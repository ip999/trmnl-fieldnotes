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
  const id=c.settings.measure||'3400TH-level-stage-i-15_min-mASD';
  if(!/^[\w.-]+-level-[\w.-]+$/.test(id))throw Error();
  const r=await readJSON('https://environment.data.gov.uk/flood-monitoring/id/measures/'+encodeURIComponent(id)+'/readings?_sorted&_limit=5');
  const rows=r.items.sort((a,b)=>Date.parse(b.dateTime)-Date.parse(a.dateTime)), a=rows[0], b=rows.at(-1);
  const diff=number(a.value)-number(b.value), unit=id.split('-').at(-1);
  const station=c.settings.station_label || (id.startsWith('3400TH-')?'Kingston, Thames':id.split('-')[0]);
  const minutes=Math.round((Date.parse(a.dateTime)-Date.parse(b.dateTime))/60000);
  const stamp=(c.now-Date.parse(a.dateTime)>3*3600000?'Stale · ':'')+station+' · '+c.date(a.dateTime)+' '+c.time(a.dateTime);
  return board(number(a.value).toFixed(2)+' '+unit,rows.length<2?'Latest gauge reading':Math.abs(diff)<0.005?'Little change over '+minutes+' min':(diff>0?'Up ':'Down ')+Math.abs(diff).toFixed(3)+' '+unit+' over '+minutes+' min',rows.slice(1,4).map(p=>[c.time(p.dateTime),number(p.value).toFixed(2)+' '+unit]),stamp);
}
