// Each generated transform includes this runtime and exactly one recipe.
async function readJSON(url) {
  const response = await fetch(url, {headers: {'User-Agent': 'TRMNL-Fieldnotes/1.0 (https://github.com/ip999)'}, signal: AbortSignal.timeout(10000)});
  if (!response.ok) throw Error('Source unavailable');
  return response.json();
}
function number(value) {
  if (value === null || value === undefined || value === '' || !Number.isFinite(Number(value))) throw Error('Incomplete reading');
  return Number(value);
}
const day = 86400000;
function iso(date) { return new Date(date).toISOString().slice(0,10); }
function board(value, caption, rows, stamp) {
  return {value: String(value), caption, rows: rows.map(([label, detail]) => ({label, detail: String(detail)})), stamp};
}
async function run(input) {
  const settings = input?.trmnl?.plugin_settings?.custom_fields_values || {};
  try {
    const now = new Date();
    const zone = input?.trmnl?.user?.time_zone_iana || 'UTC';
    const time = (d) => new Intl.DateTimeFormat('en-GB', {timeZone:zone, hour:'2-digit', minute:'2-digit',hourCycle:'h23'}).format(new Date(d));
    const date = (d) => new Intl.DateTimeFormat('en-GB', {timeZone:zone,day:'numeric',month:'short'}).format(new Date(d));
    const lat = number(settings.latitude ?? 51.5), lon = number(settings.longitude ?? -0.12);
    if (Math.abs(lat)>90 || Math.abs(lon)>180) throw Error('Invalid location');
    const nextState={};
    const result=await observe({nextState, settings, now, time, date, zone, lat, lon, state:input?.trmnl?.state || {}});
    if(Object.keys(nextState).length)result.trmnl_state=nextState;
    return result;
  } catch {
    return board('No reading', 'Check the recipe settings or try the next refresh.', [], 'Source unavailable');
  }
}

async function observe(c) {
  const root='https://api.carbonintensity.org.uk/generation';
  const latest=(await readJSON(root)).data;
  const groups={Renewables:['wind','solar','hydro','biomass'],Fossil:['gas','coal'],Nuclear:['nuclear'],Imports:['imports']};
  function shares(mix) {
    if(!Array.isArray(mix)||!mix.length)throw Error('Missing mix');
    const result={Renewables:0,Fossil:0,Nuclear:0,Imports:0,Other:0};
    for(const fuel of mix){
      const name=Object.keys(groups).find(k=>groups[k].includes(fuel.fuel))||'Other';
      result[name]+=number(fuel.perc);
    }
    return result;
  }
  const current=shares(latest.generationmix);
  const from=Date.parse(latest.from),fmt=t=>new Date(t).toISOString().slice(0,16)+'Z';
  let comparison='Prior-week comparison unavailable';
  try {
    const history=(await readJSON(root+'/'+fmt(from-7*day)+'/'+fmt(from))).data;
    const days=new Map();
    for(const record of history){
      const t=Date.parse(record.from);
      if(t>=from-7*day&&t<from&&(from-t)%day===0)days.set(t,shares(record.generationmix).Renewables);
    }
    if(days.size===7){
      const mean=[...days.values()].reduce((a,b)=>a+b)/days.size;
      const delta=current.Renewables-mean;
      comparison=Math.abs(delta)<0.05?'Matches prior week at this UTC time':Math.abs(delta).toFixed(1)+' percentage points '+(delta>0?'above':'below')+' prior week at this UTC time';
    }
  } catch { /* Current composition is usable during a history outage. */ }
  const composition=Object.entries(current).map(([name,value],i)=>({name,value:Number(value.toFixed(1)),shade:['#111','#777','#aaa','#ddd','#fff'][i]}));
  const result=board(current.Renewables.toFixed(1)+'%','GB renewables · imports counted separately',[
    ['Comparison',comparison],['Fossil / nuclear',current.Fossil.toFixed(1)+'% / '+current.Nuclear.toFixed(1)+'%'],
    ['Imports / other',current.Imports.toFixed(1)+'% / '+current.Other.toFixed(1)+'%']
  ],c.date(latest.from)+' · '+c.time(latest.from)+' · '+c.zone);
  return {...result,composition};
}
