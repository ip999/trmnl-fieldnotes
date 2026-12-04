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
  const stamp=local.slice(5).replace('-','/'), r=await readJSON('https://en.wikipedia.org/api/rest_v1/feed/onthisday/selected/'+stamp);
  const items=r.selected.filter(e=>e.pages?.length).sort((a,b)=>a.year-b.year);
  const sample=[items[0],items[Math.floor(items.length/2)],items.at(-1)].filter((x,i,a)=>x&&a.indexOf(x)===i);
  const selected=sample[Math.floor(c.now.getUTCHours()/8)%sample.length];
  const clean=e=>e.text.replace(/ \(pictured\)/gi,'').trim();
  const link=e=>'https://en.wikipedia.org/wiki/'+encodeURIComponent(e.pages[0].titles.normalized.replaceAll(' ','_'));
  const others=sample.filter(e=>e!==selected);
  const result=board(String(selected.year),clean(selected),others.map(e=>{
    const words=clean(e).split(/\s+/);return [String(e.year),words.slice(0,28).join(' ')+(words.length>28?'…':'')];
  }),c.date(c.now));
  result.rows.forEach((row,i)=>{row.url=link(others[i]);});
  result.article_url=link(selected);
  return result;
}
