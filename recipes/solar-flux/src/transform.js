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
  const data=await readJSON('https://services.swpc.noaa.gov/json/goes/primary/xrays-6-hour.json');
  const valid=data.filter(p=>p.energy==='0.1-0.8nm' && Number.isFinite(p.flux) && p.flux>0 && Number.isFinite(Date.parse(p.time_tag))).sort((a,b)=>a.time_tag.localeCompare(b.time_tag));
  const last=valid.at(-1), end=Date.parse(last.time_tag), start=end-6*3600000;
  const series=valid.filter(p=>Date.parse(p.time_tag)>start);
  const peak=series.reduce((a,b)=>a.flux>=b.flux?a:b);
  const label=v=>{const i=Math.max(0,Math.min(4,Math.floor(Math.log10(v))+8));return 'ABCMX'[i]+(v/10**(i-8)).toFixed(1);};
  const bins=Array(24).fill(null);
  for(const p of series){
    const i=Math.ceil((Date.parse(p.time_tag)-start)/900000)-1;
    bins[i]=Math.max(bins[i]||0,p.flux);
  }
  const bars=bins.map(v=>v===null?0:Math.max(5,Math.min(100,20*(Math.log10(v)+8)+5)));
  return {...board(label(last.flux),'A → B → C → M → X · each step is 10× flux',[
    ['Peak over six hours',label(peak.flux)],['Peak time',c.time(peak.time_tag)],['Instrument','GOES '+last.satellite+' · 0.1–0.8 nm']
  ],(c.now-end>3600000?'Stale · ':'Observed · ')+c.date(last.time_tag)+' · '+c.time(last.time_tag)+' · '+c.zone),bars};
}
