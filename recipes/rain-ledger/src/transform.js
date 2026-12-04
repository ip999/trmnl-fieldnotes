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
  const id=c.settings.measure||'E7050-rainfall-tipping_bucket_raingauge-t-15_min-mm';
  if(!/^[\w.-]+-rainfall-[\w.-]+-15_min-mm$/.test(id))throw Error();
  const r=await readJSON('https://environment.data.gov.uk/flood-monitoring/id/measures/'+encodeURIComponent(id)+'/readings?_sorted&_limit=96');
  const records=r.items.filter(p=>Date.parse(p.dateTime)>+c.now-day && Date.parse(p.dateTime)<=+c.now);
  if(!records.length)throw Error();
  const sum=records.reduce((s,p)=>s+number(p.value),0), peak=records.reduce((a,b)=>number(a.value)>=number(b.value)?a:b);
  return board(sum.toFixed(1)+' mm',(records.length<96?'Partial 24-hour total':'Complete 24-hour total'),[['Coverage',records.length+' / 96 intervals'],['Wet intervals',records.filter(p=>p.value>0).length],['Peak quarter hour',peak.value+' mm']],(c.settings.station_label||id.split('-')[0])+' · '+c.date(c.now));
}
