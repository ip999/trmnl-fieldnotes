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
  const preset={kingston:['3400TH','Kingston, Thames'],worcester:['2642','Worcester, Severn'],shrewsbury:['2077','Welsh Bridge, Severn'],gloucester:['2165','Gloucester, Severn']}[c.settings.gauge];
  const id=preset?preset[0]+'-level-stage-i-15_min-mASD':c.settings.measure||'3400TH-level-stage-i-15_min-mASD';
  if(!/^[\w.-]+-level-[\w.-]+$/.test(id))throw Error();
  const stationId=id.split('-level-')[0],root='https://environment.data.gov.uk/flood-monitoring/id/';
  const [r,meta]=await Promise.all([readJSON(root+'measures/'+encodeURIComponent(id)+'/readings?_sorted&_limit=5'),readJSON(root+'stations/'+encodeURIComponent(stationId)).catch(()=>({}))]);
  const station=meta.items||{}, scale=station.stageScale||{};
  const rows=r.items.sort((a,b)=>Date.parse(b.dateTime)-Date.parse(a.dateTime)), latest=rows[0], oldest=rows.at(-1);
  const value=number(latest.value),diff=value-number(oldest.value),unit=id.split('-').at(-1);
  const measures=Array.isArray(station.measures)?station.measures:[station.measures];
  const matches=measures.some(m=>m?.['@id']?.endsWith('/'+id) && m.qualifier==='Stage');
  const comparable=matches && unit==='mASD' && Number.isFinite(scale.typicalRangeLow) && Number.isFinite(scale.typicalRangeHigh) && scale.typicalRangeLow<scale.typicalRangeHigh;
  const range=comparable?(value<scale.typicalRangeLow?'Below':value>scale.typicalRangeHigh?'Above':'Within')+' usual range':'Usual range unavailable';
  const minutes=Math.round((Date.parse(latest.dateTime)-Date.parse(oldest.dateTime))/60000);
  const label=(preset?.[1]||c.settings.station_label||station.label||stationId);
  const datum={'mASD':'metres above stage datum','mAOD':'metres above Ordnance Datum',m:'metres'}[unit]||unit;
  const stamp=(c.now-Date.parse(latest.dateTime)>3*3600000?'Stale · ':'')+c.date(latest.dateTime)+' '+c.time(latest.dateTime);
  return board(value.toFixed(2)+' '+unit,label+' · '+range,[
    ['Typical range',comparable?scale.typicalRangeLow+'–'+scale.typicalRangeHigh+' '+unit:'Not published for this scale'],
    ['Change over '+minutes+' min',rows.length>1?(diff>=0?'+':'')+diff.toFixed(3)+' '+unit:'One reading'],
    ['Reference',datum]
  ],stamp);
}
