const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const {recipeEngine} = require('./liquid.cjs');

const base = Date.parse('2026-12-01T00:00:00Z');
const day = 86400000;

async function exercise(slug) {
  const cards = fs.readFileSync('src/decks/' + slug + '.tsv','utf8').trimEnd().split(/\r?\n/).map(row=>row.split('\t'));
  const dir = 'recipes/'+slug+'/src';
  const engine = recipeEngine(dir);
  const shared = fs.existsSync(dir+'/shared.liquid');
  const code = fs.readFileSync('recipes/'+slug+'/src/transform.js','utf8');
  const markup = fs.readFileSync('recipes/'+slug+'/src/quadrant.liquid','utf8');
  const size = cards.length;
  assert.ok(size>=200);
  assert.equal(new Set(cards.map(row=>row[1].trim().toLowerCase())).size,size);
  assert.equal(new Set(cards.map(row=>row[2].trim().toLowerCase())).size,size);
  const titles = new Map(cards.map((row,i)=>[row[1],i]));
  let timestamp = base;
  class Clock extends Date {constructor(...args){super(...(args.length?args:[timestamp]));}}
  const math=Object.create(Math);
  math.random=()=>0.125;
  const scope=vm.createContext({Date:Clock,Intl,Math:math});
  vm.runInContext(code,scope);
  function get(d,state={},settings={},hour=12,zone='UTC'){
    timestamp=base+(d*24+hour)*3600000;
    return scope.run({trmnl:{state,user:{time_zone_iana:zone},plugin_settings:{custom_fields_values:settings}}});
  }

  let state={};
  const cases=[];
  const cycles=[[],[],[]];
  for(let d=0;d<size*3;d++){
    const card=await get(d,state);
    state=card.trmnl_state;
    const i=titles.get(card.value);
    assert.ok(i!==undefined);
    const row=cards[i];
    assert.equal(card.caption,row[2]);
    assert.equal(card.source,row[3]);
    assert.equal(card.link,row[4]);
    assert.ok(card.stamp.endsWith((i+1)+' / '+size));
    assert.ok(!card.value.endsWith('?'),slug+' '+card.value);
    cycles[Math.floor(d/size)].push(i);
    if(d<size) {
      const html = await engine.parseAndRender(markup,card);
      const example = {slug,offset:i,html};
      if(shared) {
        example.layouts = {quadrant:html};
        for(const layout of ['full','half_horizontal','half_vertical']){
          example.layouts[layout] = await engine.parseAndRender(fs.readFileSync(dir+'/'+layout+'.liquid','utf8'),card);
        }
        const explanation=await engine.parseAndRender('{{ caption | escape }}',card);
        for(const rendered of Object.values(example.layouts)) assert.ok(rendered.includes(explanation),card.value);
      }
      cases.push(example);
    }
  }
  for(const cycle of cycles) assert.equal(new Set(cycle).size,size);
  assert.notDeepEqual(cycles[0],cycles[1]);
  assert.notEqual(cycles[0].at(-1),cycles[1][0]);
  assert.notEqual(cycles[1].at(-1),cycles[2][0]);
  assert.notDeepEqual(cycles[0],Array.from({length:size},(_,i)=>i));

  const initial=await get(0);
  assert.equal((await get(0,initial.trmnl_state,{},23)).value,initial.value);
  assert.equal(titles.get((await get(45,initial.trmnl_state)).value),cycles[0][45]);
  math.random=()=>0.89;
  const other=await get(0);
  const otherWeek=[];
  for(let d=0;d<7;d++) otherWeek.push(titles.get((await get(d,other.trmnl_state)).value));
  assert.notDeepEqual(otherWeek,cycles[0].slice(0,7));
  const past={first:Math.floor(base/day)};
  const elapsed=42;
  const learning=slug.startsWith('learn-');
  const index=learning?((elapsed-Math.floor(elapsed/4)+15)%20):(elapsed+15)%16;
  const upgraded=await get(elapsed,past,{offset:15});
  assert.equal(upgraded.value,cards[index][1]);
  assert.equal((await get(elapsed,upgraded.trmnl_state,{offset:15},23)).value,upgraded.value);
  if(learning){
    const spaced=await get(42,{...past,rhythm:'spaced',shift:0},{});
    assert.equal(spaced.value,cards[21][1]);
    const before=await get(42,spaced.trmnl_state,{mode:'scheduled',reveal:16},6);
    assert.equal(before.caption,spaced.caption);
  }
  const ordered=await get(0,{}, {order:'published',offset:size-1});
  if(shared) {
    const orderedSwitch=await get(0,initial.trmnl_state,{order:'published',offset:9});
    assert.equal(orderedSwitch.value,cards[9][1]);
    const retiredLastCard = {...initial.trmnl_state, size:size+1, order:'published', offset:size, opening:size};
    const migrated=await get(0,retiredLastCard,{order:'shuffle'});
    assert.ok(cards.some(card=>card[1]===migrated.value),'A removed opening card must resolve to a current card');
    assert.equal(migrated.trmnl_state.size,size);
  }
  assert.equal(ordered.value,cards.at(-1)[1]);
  assert.equal((await get(1,ordered.trmnl_state,{order:'published',offset:size-1})).value,cards[0][1]);
  const switched=await get(0,ordered.trmnl_state,{order:'shuffle'});
  assert.equal(switched.value,ordered.value);
  const late=await get(0,{}, {},23,'America/New_York');
  assert.equal((await get(1,late.trmnl_state,{},2,'America/New_York')).value,late.value);
  assert.notEqual((await get(1,late.trmnl_state,{},6,'America/New_York')).value,late.value);
  return cases;
}
(async()=>{
  const cases=[];
  for(const slug of ['learn-ai','learn-cyber','did-you-know','safer-setting'])cases.push(...await exercise(slug));
  fs.writeFileSync('.renders/cards.json',JSON.stringify(cases));
  console.log(cases.length+' sourced cards checked across three complete shuffle cycles, upgrades and local midnight.');
})().catch(err=>{console.error(err);process.exitCode=1;});
