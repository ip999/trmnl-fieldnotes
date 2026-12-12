const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

const layouts = ['full','half_horizontal','half_vertical','quadrant'];
const wikiFeeds = {'archive-day':'selected','born-on-this-day':'births','todays-observances':'holidays'};

// The real merge variables also serve as expectations for the DOM/link checks.
async function nativeCases(slug, dir, engine, fixture, execute, input, normal, output) {
  if (!fs.existsSync(path.join(dir,'shared.liquid')) || ['learn-ai','did-you-know'].includes(slug)) return;
  const replay = async url => {
    const call = fixture.calls.find(call=>call.url===url);
    if (!call) throw Error('Unrecorded URL '+url);
    return {ok:true,json:async()=>structuredClone(call.payload)};
  };
  const cases = [{name:'normal',data:normal}];
  async function add(name, {settings={}, at=fixture.date, network=replay}={}) {
    const user = {...input.trmnl,plugin_settings:{custom_fields_values:settings}};
    const data = await execute(network,{trmnl:user},at);
    cases.push({name,data});
    return data;
  }
  if (fixture.calls.length) await add('offline',{network:async()=>{throw Error('offline')}});
  if (slug in wikiFeeds) {
    await add('empty',{network:async()=>({ok:true,json:async()=>({[wikiFeeds[slug]]:[]})})});
    const escapedUrl='https://en.wikipedia.org/wiki/Example?title=A%26B&oldid=21';
    cases.push({name:'escaped article and rows',data:{
      ...normal, value:'Example <fieldnotes-check> & “quoted”',
      caption:'Caption <fieldnotes-check> & source', article_url:escapedUrl,
      rows:[{label:'100 BCE',detail:'Row <fieldnotes-check> & source',url:escapedUrl+'&section=2'}]
    }});
  }
  if (slug==='archive-day') {
    const history = require('../fixtures/archive-day-long.json');
    const long = await add('April 5 long anniversary',{
      at:history.at,
      network:async url=>{
        assert.equal(url,history.source);
        return {ok:true,json:async()=>history};
      }
    });
    assert.equal(long.caption.length,250);
    assert.deepEqual(Array.from(long.rows,row=>row.label),['1242','2000']);
  }
  if (slug==='born-on-this-day') {
    for (const hour of ['00','16']) await add('lead at '+hour,{at:fixture.date.slice(0,11)+hour+':00:00Z'});
  }
  // Synthetic boundary-length copy exercises the reviewer's largest permitted lead.
  if (slug==='todays-observances' || slug==='born-on-this-day') {
    const birthday=slug==='born-on-this-day';
    const value=birthday?'Alexandra Elizabeth Margaret Caroline Fitzgerald':'Day of the Workers of the Agricultural and Processing Industry';
    const caption=birthday?'She wrote about the lives of working families and collected their letters and photographs for a new archive that later opened to the public.':'The observance honours people who work in farming and food processing. Families and colleagues gather for local celebrations after the harvest season has ended.';
    assert.equal(value.length,birthday?48:62);
    assert.equal(caption.length,birthday?140:160);
    cases.push({name:'long title and opening',data:{...normal,value,caption}});
  }
  if (slug==='weather-verdict') {
    for (const focus of ['laundry','layers','jog']) await add(focus,{settings:{focus}});
  }
  if (slug==='asteroid-census') {
    assert.equal(normal.value,'43,402');
    assert.equal(normal.stamp,'10 Dec 2026');
    assert.deepEqual(Array.from(normal.rows,r=>r.detail),['11,740','883']);
    // The source's January 2000, 2010, 2020 and 2026 counts on a 50,000-object scale.
    for (const [key,counts] of [['all',[879,6698,21998,40645]],['large',[759,4266,8838,11453]]]) {
      const points=normal.chart[key].split(' ').map(point=>point.split(',').map(Number));
      for (const [i,quarter] of [0,40,80,104].entries()) {
        assert.equal(points[quarter][1],Math.round(1000*(1-counts[i]/50000)));
      }
    }
    const decade=await add('last ten years',{settings:{history:'decade'}});
    assert.notEqual(decade.chart.start,normal.chart.start);
    assert.equal(decade.value,normal.value);
    await add('incomplete source',{network:async()=>({ok:true,json:async()=>[{},[]]})});
  }
  if (slug==='frizz-watch') {
    for (const sensitivity of ['sensitive','tolerant']) await add(sensitivity,{settings:{sensitivity}});
    const humid = await add('humid forecast over midnight',{network:async url=>{
      const payload = await (await replay(url)).json();
      payload.properties.timeseries.forEach((hour,i)=>{
        const details = hour.data.instant.details;
        details.air_temperature = i<8 ? 16 : 21;
        details.relative_humidity = 100;
      });
      return {ok:true,json:async()=>payload};
    }});
    assert.equal(humid.rows[0].label,'3 Dec 22:00–4 Dec 06:00');
    assert.deepEqual(Array.from(humid.rows,row=>row.detail),['Moderate · 16.0°C','High · 21.0°C','High · 21.0°C']);
  }
  if (slug==='dark-sky-window') await add('clear sky required',{settings:{cloud_limit:0}});
  if (slug==='meteor-shower-watch') {
    await add('polar daylight',{settings:{latitude:-90,longitude:0}});
    await add('after last peak',{at:'2028-01-01T12:00:00Z'});
  }
  for (const example of cases) {
    const {trmnl_state,...visible}=example.data;
    example.data=visible;
    example.layouts={};
    for (const layout of layouts) {
      const template=fs.readFileSync(path.join(dir,layout+'.liquid'),'utf8');
      example.layouts[layout]=await engine.parseAndRender(template,visible);
    }
  }
  fs.writeFileSync(path.join(output,slug+'-native.json'),JSON.stringify(cases));
}

module.exports = {nativeCases};
