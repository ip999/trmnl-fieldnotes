const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const test = require('node:test');

const root = path.resolve(__dirname, '..');
const code = fs.readFileSync(path.join(root, 'recipes/born-on-this-day/src/transform.js'), 'utf8');
const fixture = require('../fixtures/born-on-this-day.json');
const feed = fixture.calls[0].payload;
async function render(payload, hour = 0, zone = 'UTC') {
  const date = '2026-12-11T' + String(hour).padStart(2, '0') + ':00:00Z';
  class Clock extends Date { constructor(...args) { super(...(args.length ? args : [date])); } }
  let requested;
  const fetch = async url => {
    requested = url;
    return {ok: true, json: async () => payload};
  };
  const data = await vm.runInNewContext(code + '\nrun({trmnl:{user:{time_zone_iana:zone}}})', {Date:Clock, fetch, Intl, AbortSignal, zone});
  return {data:JSON.parse(JSON.stringify(data)), requested};
}

test('three local eight-hour slots feature three different people from the real feed', async () => {
  const names = [];
  for (const hour of [0, 8, 16]) {
    const {data, requested} = await render(feed, hour);
    assert.equal(requested, fixture.calls[0].url);
    assert.equal(data.rows.length, 2);
    assert.match(data.article_url, /^https:\/\/en\.wikipedia\.org\/wiki\//);
    assert.equal(data.calendar_url, 'https://en.wikipedia.org/wiki/December_11#Births');
    assert.ok(feed.births.some(entry => entry.year === Number(data.birth_year) && entry.text.startsWith(data.value + ', ')));
    names.push(data.value);
  }
  assert.equal(new Set(names).size, 3);
});
test('uses local calendar date and local rotation at the UTC boundary', async () => {
  const {requested, data} = await render(feed, 0, 'America/Los_Angeles');
  assert.match(requested, /\/12\/10$/);
  assert.equal(data.calendar_url, 'https://en.wikipedia.org/wiki/December_10#Births');
  assert.equal((await render(feed, 12, 'Asia/Tokyo')).data.value, (await render(feed, 21)).data.value);
});
test('empty, failed and malformed lists have distinct useful messages', async () => {
  assert.equal((await render({births:[]})).data.value, 'No birthdays listed');
  for (const input of [null, {}, {births:[{year:1902,text:'Example, author',pages:{}}]}]) {
    assert.equal((await render(input)).data.value, 'Birthdays unavailable');
  }
});
test('matches the named person, removes death note and handles BCE dates', async () => {
  const row = {year:-20,text:'Example, poet (died 10)',pages:[{titles:{normalized:'Rome'}},{titles:{normalized:'Example (poet)'}}]};
  const {data} = await render({births:[row,row]});
  assert.equal(data.value,'Example');
  assert.equal(data.birth_year,'20 BCE');
  assert.equal(data.caption,'Poet');
  assert.equal(data.rows.length,0);
  assert.match(data.article_url,/Example_\(poet\)$/);
});
