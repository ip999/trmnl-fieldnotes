// Deliberately vary provider data and installed settings independently of the reference snapshots.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
async function test(slug,payload,settings={},now='2026-12-03T12:00:00Z',zone='UTC'){
  class Clock extends Date{constructor(...args){super(...(args.length?args:[now]));}}
  const input={trmnl:{user:{time_zone_iana:zone},plugin_settings:{custom_fields_values:settings}}};
  const code=fs.readFileSync('recipes/'+slug+'/src/transform.js','utf8');
  return vm.runInNewContext(code+'\nrun(input)',{input,Date:Clock,Intl,AbortSignal,fetch:async()=>({ok:true,json:async()=>payload})});
}
(async()=>{
  assert.equal((await test('air-and-pollen',{hourly:{time:['2026-12-03T12:00'],european_aqi:[20],grass_pollen:[null],birch_pollen:[0]}})).rows[0].detail,'No coverage');
  assert.equal((await test('close-approaches',{count:'0'})).value,'Clear list');
  assert.equal((await test('seismic-day',{features:[],metadata:{generated:Date.now()}})).value,'Quiet day');
  assert.equal((await test('travel-wallet',{rates:{USD:2,EUR:1.5,CHF:1}}, {budget:40,currency:'gbp'})).value.replace(/\s/g,' '),'EUR 60.00');
  assert.equal((await test('holiday-bridge',{'scotland':{events:[{title:'Holiday',date:'2026-12-03'}]}},{region:'scotland'})).value,'Today');
  assert.equal((await test('grid-window',{data:[{from:'2026-12-03T13:00Z',to:'2026-12-03T13:30Z',intensity:{forecast:20}},{from:'2026-12-03T14:00Z',to:'2026-12-03T14:30Z',intensity:{forecast:10}}]})).value,'Forecast unavailable');
  assert.equal((await test('river-trace',{items:[{dateTime:'2026-12-03T08:00Z',value:0}]})).value,'0.00 mASD');
  assert.equal((await test('bird-notebook',[],{api_key:'fixture-only',region:'GB'})).value,'No reports');
  assert.equal((await test('lunar-light',{}, {},'2000-01-06T18:14:00Z')).value,'0%');
  assert.equal((await test('garden-chill',{}, {latitude:91})).value,'No reading');
  const rain={items:[{value:'9.5',dateTime:'2026-12-03T11:45Z'}, {value:'10',dateTime:'2026-12-03T11:30Z'}]};
  const ledger=await test('rain-ledger',rain);
  assert.equal(ledger.rows[2].detail,'10 mm');
  assert.equal((await test('holiday-bridge',{'scotland':{events:[{title:'Holiday',date:'2026-12-04'}]}},{region:'scotland'})).value,'1 day');
  const solar={status:'OK',results:{day_length:86400}};
  const daylight=await test('daylight-ledger',solar,{},'2026-12-03T12:30:00Z','Pacific/Auckland');
  assert.equal(daylight.caption,'Daylight on 4 Dec');
  const short={properties:{timeseries:[{time:'2026-12-03T12:00Z',data:{instant:{details:{air_temperature:8,relative_humidity:60,wind_speed:1,cloud_area_fraction:5}},next_1_hours:{details:{precipitation_amount:0}}}}]}};
  assert.equal((await test('garden-chill',short)).value,'No reading');
  assert.equal((await test('reading-room',{items:[{articles:[{article:'Special:Search',views:100},{article:'Star_Trek:_Voyager',views:90}]}]})).value,'Star Trek: Voyager');
  const wrongDuration={data:[{from:'2026-12-03T13:00Z',to:'2026-12-03T13:15Z',intensity:{forecast:3}},{from:'2026-12-03T13:15Z',to:'2026-12-03T13:30Z',intensity:{forecast:4}}]};
  assert.equal((await test('grid-window',wrongDuration)).value,'Forecast unavailable');
  console.log('Edge cases passed.');
})().catch(e=>{console.error(e);process.exitCode=1;});
