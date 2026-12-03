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
  const region=(c.settings.region||'GB-ENG').toUpperCase(), key=c.settings.api_key;
  if(!key)return board('Add eBird key','Enter your personal API key in recipe settings.',[],'Setup required');
  if(!/^[A-Z]{2}(-[A-Z0-9]{1,4}){0,2}$/.test(region))throw Error();
  const resp=await fetch('https://api.ebird.org/v2/data/obs/'+region+'/recent/notable?back=7&detail=simple&maxResults=100',{headers:{'X-eBirdApiToken':key},signal:AbortSignal.timeout(10000)});
  if(!resp.ok)throw Error();
  const data=await resp.json();
  const birds=[...new Map(data.slice().reverse().map(p=>[p.speciesCode,p])).values()].sort((a,b)=>b.obsDt.localeCompare(a.obsDt));
  if(!birds.length)return board('No reports','No notable sightings reported this week.',[],region);
  return board(birds[0].comName,'Latest notable report · '+birds[0].obsDt,birds.slice(0,3).map(p=>[p.comName,p.obsDt.slice(5,10)]),region+' · past week');
}
