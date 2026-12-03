const fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict');
const {Liquid}=require('liquidjs');
const engine=new Liquid();
(async()=>{
  const cases=[];
  for(const slug of ['learn-ai','learn-cyber','did-you-know','safer-setting']){
    const code=fs.readFileSync('recipes/'+slug+'/src/transform.js','utf8');
    const markup=fs.readFileSync('recipes/'+slug+'/src/quadrant.liquid','utf8');
    const base=Date.parse('2026-12-01T00:00:00Z'), first=base/86400000;
    const get=(d,h,settings={},zone='UTC')=>{
      class Clock extends Date{constructor(...args){super(...(args.length?args:[base+(d*24+h)*3600000]));}}
      return vm.runInNewContext(code+'\nrun(input)',{Date:Clock,Intl,input:{trmnl:{state:{first},user:{time_zone_iana:zone},plugin_settings:{custom_fields_values:settings}}}});
    };
    const count=slug.startsWith('learn-')?20:16;
    const seen=new Set();
    for(let d=0;d<count*2;d++){
      const card=await get(d,12);seen.add(card.value);
      assert.equal(card.trmnl_state.first,first);
    }
    assert.equal(seen.size,count);
    for(let offset=0;offset<count;offset++){
      const card=await get(0,12,{offset});
      cases.push({slug,offset,html:await engine.parseAndRender(markup,card)});
    }
    if(slug.startsWith('learn-')){
      const settings={mode:'scheduled',reveal:16};
      const morning=await get(0,15,settings), afternoon=await get(0,16,settings);
      assert.equal(morning.value,afternoon.value);
      assert.ok(morning.stamp.includes('Recall') && !afternoon.stamp.includes('Recall'));
      assert.notEqual(morning.caption,afternoon.caption);
      assert.equal((await get(3,16,settings)).value,afternoon.value);
      assert.equal((await get(0,16,settings,'America/New_York')).caption,morning.caption);
    }
  }
  fs.writeFileSync('.renders/cards.json',JSON.stringify(cases));
  console.log(cases.length+' curriculum cards checked, including rotation, review and timezone reveal.');
})().catch(e=>{console.error(e);process.exitCode=1;});
