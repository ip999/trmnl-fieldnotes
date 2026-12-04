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
  const station=c.settings.station||'8518750';
  if(!/^\d{7}$/.test(station))throw Error();
  const fmt=d=>iso(d).replaceAll('-','');
  const r=await readJSON('https://api.tidesandcurrents.noaa.gov/api/prod/datagetter?product=predictions&interval=hilo&datum=MLLW&units=metric&time_zone=gmt&format=json&application=TRMNL_Fieldnotes&station='+station+'&begin_date='+fmt(c.now)+'&end_date='+fmt(+c.now+2*day));
  const turns=r.predictions.map(p=>({...p,at:p.t.replace(' ','T')+'Z'})).filter(p=>Date.parse(p.at)>=+c.now);
  const type=p=>p.type==='H'?'High':'Low', next=turns[0];
  return board(c.time(next.at),c.date(next.at)+' · '+type(next)+' tide · '+number(next.v).toFixed(2)+' m MLLW',turns.slice(1,4).map(p=>[type(p)+' · '+c.date(p.at),c.time(p.at)+' / '+number(p.v).toFixed(2)+' m']),(station==='8518750'?'The Battery, NY':'NOAA '+station)+' · '+c.zone);
}
