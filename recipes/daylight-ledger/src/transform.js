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
  const local=new Intl.DateTimeFormat('en-CA',{timeZone:c.zone,year:'numeric',month:'2-digit',day:'2-digit'}).format(c.now);
  const midnight=Date.parse(local+'T12:00:00Z');
  const get=async d=>{const r=await readJSON('https://api.sunrise-sunset.org/json?formatted=0&lat='+c.lat+'&lng='+c.lon+'&date='+iso(d));if(r.status!=='OK')throw Error();return r.results;};
  const [a,b]=await Promise.all([get(midnight),get(midnight-day)]), seconds=number(a.day_length), delta=seconds-number(b.day_length);
  const hm=s=>Math.floor(s/3600)+'h '+Math.floor(s%3600/60)+'m';
  const polar=seconds===0||seconds>=86400;
  return board(hm(seconds),'Daylight on '+c.date(midnight),[['Since yesterday',(delta>=0?'+':'−')+Math.floor(Math.abs(delta)/60)+'m '+Math.abs(delta)%60+'s'],['Sunrise',polar?'—':c.time(a.sunrise)],['Sunset',polar?'—':c.time(a.sunset)]],c.zone);
}
