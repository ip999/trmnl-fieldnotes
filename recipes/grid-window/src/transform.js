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
  const start=c.now.toISOString().slice(0,16)+'Z', r=await readJSON('https://api.carbonintensity.org.uk/intensity/'+start+'/fw24h');
  const list=r.data.filter(x=>Date.parse(x.from)>=+c.now && Date.parse(x.to)-Date.parse(x.from)===1800000 && Number.isFinite(x.intensity.forecast)).sort((a,b)=>Date.parse(a.from)-Date.parse(b.from));
  const windows=list.slice(1).flatMap((b,i)=>Date.parse(list[i].to)===Date.parse(b.from)?[{start:list[i].from,end:b.to,mean:(list[i].intensity.forecast+b.intensity.forecast)/2}]:[]);
  const best=windows.reduce((a,b)=>a.mean<=b.mean?a:b);
  const baseline=windows[0].mean;
  const saving=baseline>0?Math.round(100*(baseline-best.mean)/baseline):0;
  const caption=saving>0?saving+'% lower forecast intensity than the next full hour':'The next full hour is at or near the minimum';
  return board(c.time(best.start),caption,[['Window ends',c.date(best.end)+' · '+c.time(best.end)],['Grid intensity',Math.round(best.mean)+' gCO₂/kWh'],['Next available hour',Math.round(windows[0].mean)+' gCO₂/kWh']],c.date(best.start)+' · '+c.zone);
}
