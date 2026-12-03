const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const {Liquid} = require('liquidjs');

const engine = new Liquid();
const base = Date.parse('2026-12-01T00:00:00Z');
const day = 86400000;
const first = base / day;

async function exercise(slug) {
  const cards = fs.readFileSync('src/decks/' + slug + '.tsv', 'utf8').trimEnd().split('\n').map(row => row.split('\t'));
  const compiled = new vm.Script(fs.readFileSync('recipes/' + slug + '/src/transform.js', 'utf8') + '\nrun(input)');
  const markup = fs.readFileSync('recipes/' + slug + '/src/quadrant.liquid', 'utf8');
  const learning = slug.startsWith('learn-');
  const count = cards.length;
  if (learning) assert.ok(count >= 200, slug + ' needs at least 200 lessons');
  assert.equal(new Set(cards.map(row => row[1].trim().toLowerCase())).size, count);
  let timestamp = base;
  class Clock extends Date {
    constructor(...args) { super(...(args.length ? args : [timestamp])); }
  }
  // Each call gets a fresh global scope, just as a new serverless run would.
  function get(d, hour, settings = {}, zone = 'UTC', state = {}) {
    timestamp = base + (d * 24 + hour) * 3600000;
    return compiled.runInNewContext({Date: Clock, Intl, input: {trmnl: {
      state, user: {time_zone_iana: zone}, plugin_settings: {custom_fields_values: settings}
    }}});
  }

  let state = {};
  const studied = [];
  const reviewed = new Set();
  const cases = [];
  for (let d = 0; d < (learning ? count * 2 + 7 : count); d++) {
    const card = await get(d,12,{},'UTC',state);
    state = card.trmnl_state;
    assert.equal(state.first,first);
    if (learning && d % 2) {
      const expected = cards[((d - (d >= 7 ? 7 : 1)) / 2) % count];
      assert.equal(card.value, expected[1]);
      reviewed.add(card.value);
      continue;
    }
    if (studied.length === count) continue;
    const row = cards[studied.length];
    assert.equal(card.value, row[1]);
    assert.equal(card.caption, row[2]);
    if (row.length === 5) {
      assert.equal(card.source, row[3]);
      assert.equal(card.link, row[4]);
    }
    studied.push(card.value);
    cases.push({slug, offset: studied.length - 1, html: await engine.parseAndRender(markup,card)});
  }
  assert.equal(studied.length, count);
  if (learning) {
    assert.equal(reviewed.size,count);
    const settings = {mode:'scheduled',reveal:16};
    const morning = await get(0,15,settings);
    const afternoon = await get(0,16,settings);
    const full = fs.readFileSync('recipes/' + slug + '/src/full.liquid', 'utf8');
    fs.writeFileSync('.renders/' + slug + '-recall.html', await engine.parseAndRender(full,morning));
    assert.equal(morning.value,afternoon.value);
    assert.equal(morning.topic,'Recall');
    assert.equal(morning.link,undefined);
    assert.equal(morning.source,'Question');
    assert.equal(afternoon.link,cards[0][4]);
    assert.equal((await get(0,16,settings,'America/New_York')).caption,morning.caption);
    assert.equal((await get(0,12,{offset:count-1})).value,cards[count-1][1]);
    assert.equal((await get(0,12,{offset:'unusable'})).value,cards[0][1]);
    const legacyDay = 42;
    const upgraded = await get(legacyDay,12,{},'UTC',{first});
    assert.equal(upgraded.value,cards[(legacyDay-Math.floor(legacyDay/4))%20][1]);
    const wrapped = await get(legacyDay,12,{offset:15},'UTC',{first});
    assert.equal(wrapped.value,cards[(legacyDay-Math.floor(legacyDay/4)+15)%20][1]);
    const changed = await get(legacyDay,12,{rhythm:'daily'},'UTC',upgraded.trmnl_state);
    assert.equal(upgraded.value,changed.value);
    const tomorrow = await get(legacyDay+1,12,{rhythm:'daily'},'UTC',changed.trmnl_state);
    assert.notEqual(tomorrow.value,changed.value);
  }
  return cases;
}

(async()=>{
  const cases=[];
  for (const slug of ['learn-ai','learn-cyber','did-you-know','safer-setting']) cases.push(...await exercise(slug));
  fs.writeFileSync('.renders/cards.json',JSON.stringify(cases));
  console.log(cases.length + ' cards checked, including every source, full rotation, one-week review and upgrade paths.');
})().catch(err=>{console.error(err);process.exitCode=1;});
