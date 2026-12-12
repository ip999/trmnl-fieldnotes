// Exercise the distributed scripts in isolation, then render their Liquid with the resulting merge variables.
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const path = require('node:path');
const {recipeEngine} = require('./liquid.cjs');
const {nativeCases} = require('./native-cases.cjs');
const index = require('./index.json');
const record = process.argv.includes('--record');
const live = process.argv.includes('--live');
const root = path.resolve(__dirname,'..');
process.chdir(root);
const realFetch = global.fetch;
const output = path.join(root,'.renders');
fs.mkdirSync(output,{recursive:true});

async function check({slug}) {
  const dir='recipes/'+slug+'/src', raw=fs.readFileSync(dir+'/transform.js','utf8');
  const engine=recipeEngine(dir);
  const file='fixtures/'+slug+'.json';
  const fixture=(record||live)?{date:new Date().toISOString(),calls:[]}:JSON.parse(fs.readFileSync(file));
  const input={trmnl:{user:{time_zone_iana:'Europe/London'},plugin_settings:{custom_fields_values:{}}}};
  const fields=input.trmnl.plugin_settings.custom_fields_values;
  if(slug==='bird-notebook') fields.api_key='fixture-only';
  let index=0;
  async function fetch(url,options){
    if(record||live){
      let payload;
      if(slug==='bird-notebook'){
        payload=[{speciesCode:'waxwin',comName:'Bohemian Waxwing',obsDt:'2026-12-03 08:30'},{speciesCode:'hoopoe',comName:'Eurasian Hoopoe',obsDt:'2026-12-02 09:10'}];
        fixture.synthetic=true;
      }else{
        const res=await realFetch(url,options);
        if(!res.ok){console.error(slug,res.status,new URL(url).hostname);throw Error(res.status);}
        payload=slug.endsWith('-news') || ['the-space-race','satellites-in-orbit'].includes(slug)?await res.text():await res.json();
        if(slug==='the-space-race'){
          const headers={'content-range':res.headers.get('content-range'),'last-modified':res.headers.get('last-modified')};
          fixture.calls.push({url,payload,status:res.status,headers});
          return {ok:res.ok,status:res.status,headers:res.headers,text:async()=>payload};
        }
      }
      fixture.calls.push({url,payload});
      return {ok:true,text:async()=>payload,json:async()=>payload};
    }
    const hit=fixture.calls.find(q=>q.url===url);
    if(!hit)throw Error('URL not in fixture '+url);
    index++;
    return {ok:true,status:hit.status || 200,headers:{get:key=>hit.headers?.[key]},text:async()=>hit.payload,json:async()=>structuredClone(hit.payload)};
  }
  const math=Object.create(Math);
  math.random=()=>0.125; // Stable demo installation seed for screenshot and replay.
  function execute(network,args=input,at=fixture.date){
    class Clock extends Date {constructor(...args){super(...(args.length?args:[at]));} static now(){return Date.parse(at);}}
    return vm.runInNewContext(raw+'\nrun(input)',{fetch:network,input:args,Date:Clock,Math:math,Intl,AbortSignal,URL});
  }
  const data=await execute(fetch);
  assert.notEqual(data.value,'No reading',slug+' failed to obtain a reading');
  assert.ok(data.caption && data.stamp && Array.isArray(data.rows));
  if(live){
    console.log(slug, data.value);
    return;
  }
  if(record){
    fixture.expected={...data};
    if(fixture.expected.trmnl_state?.forecast)delete fixture.expected.trmnl_state;
    fs.writeFileSync(file,JSON.stringify(fixture)+'\n');
  }else{
    const visible={...data};
    if(visible.trmnl_state?.forecast){
      assert.ok(JSON.stringify(visible.trmnl_state).length<8192);
      const cached=await execute(async(url,options)=>{
        if(url.includes('api.met.no'))throw Error('Repeated cached forecast');
        return fetch(url,options);
      },{trmnl:{...input.trmnl,state:visible.trmnl_state}});
      assert.equal(cached.value,data.value);
      delete visible.trmnl_state;
    }
    assert.deepEqual(JSON.parse(JSON.stringify(visible)),fixture.expected);
    assert.ok(index>=fixture.calls.length);
  }
  if(fixture.calls.length) {
    const offline = await execute(async()=>{throw Error('offline');});
    const weatherOrGrid = ['dark-sky-window','frizz-watch','weather-verdict','grid-window'].includes(slug);
    const wikipediaOffline = {
      'archive-day': 'Anniversaries unavailable',
      'born-on-this-day': 'Birthdays unavailable',
      'todays-observances': 'Calendar unavailable'
    };
    const expected = wikipediaOffline[slug] || (weatherOrGrid ? 'Forecast unavailable' : 'No reading');
    assert.equal(offline.value, fixture.offline_value || expected, slug);
  }
  if(slug==='bird-notebook')assert.equal((await execute(fetch,{trmnl:{}})).value,'Add eBird key');
  if(slug==='anthropic-news'){
    const longest=fixture.calls[0].payload.match(/Anthropic announces closing of initial public offering[^<]+/i)?.[0];
    assert.ok(longest && longest.length>150, 'Expected long headline in newsroom fixture');
    const stress=await engine.parseAndRender(fs.readFileSync(dir+'/full.liquid','utf8'),{...data,value:longest});
    fs.writeFileSync(path.join(output,'long-headline.html'),stress);
  }
  if(['aisi-news','metr-news'].includes(slug)){
    const titles=[data.value,...data.rows.map(row=>row.label)];
    const longest=titles.reduce((a,b)=>a.length>=b.length?a:b);
    const html=await engine.parseAndRender(fs.readFileSync(dir+'/full.liquid','utf8'),{...data,value:longest});
    fs.writeFileSync(path.join(output,slug+'-long-summary.html'),html);
  }
  for(const layout of ['full','half_horizontal','half_vertical','quadrant']){
    const html=await engine.parseAndRender(fs.readFileSync(dir+'/'+layout+'.liquid','utf8'),data);
    fs.writeFileSync(path.join(output,slug+'-'+layout+'.html'),html);
    assert.ok(!html.includes('{{')&&!html.includes('{%'));
  }
  console.log(slug,data.value,data.caption.slice(0,72));
  await nativeCases(slug,dir,engine,fixture,execute,input,data,output);
}
(async()=>{let failed=0;for(const row of index.filter(r=>(!live || r.slug!=='bird-notebook') && (!process.env.ONLY || process.env.ONLY.split(',').includes(r.slug)))){try{await check(row);}catch(e){failed++;console.error(row.slug,e.message);}}process.exitCode=failed?1:0;})();
