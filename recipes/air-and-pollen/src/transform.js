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
  const key=c.settings.api_key;
  if(c.settings.access==='commercial' && !key)return board('Add customer key','Enter an Open-Meteo key with Air Quality access. No request has been made.',[],'Commercial access');
  const host=key?'customer-air-quality-api':'air-quality-api';
  const types=['pm2_5','pm10','nitrogen_dioxide','ozone','sulphur_dioxide'];
  const fields=['european_aqi',...types.map(k=>'european_aqi_'+k),'grass_pollen','birch_pollen','alder_pollen'];
  const r=await readJSON('https://'+host+'.open-meteo.com/v1/air-quality?forecast_hours=1&latitude='+c.lat+'&longitude='+c.lon+'&hourly='+fields.join(',')+(key?'&apikey='+encodeURIComponent(key):''));
  const h=r.hourly,a=number(h.european_aqi[0]),bands=['Good','Fair','Moderate','Poor','Very poor','Extremely poor'];
  const labels={pm2_5:'PM2.5',pm10:'PM10',nitrogen_dioxide:'NO₂',ozone:'Ozone',sulphur_dioxide:'SO₂'};
  const present=types.filter(k=>Number.isFinite(h['european_aqi_'+k]?.[0]));
  const leaders=present.filter(k=>h['european_aqi_'+k][0]===Math.max(...present.map(t=>h['european_aqi_'+t][0])));
  const cause=leaders.length?' · highest available: '+leaders.map(k=>labels[k]).join(' / '):' · contributor unavailable';
  return board(bands[Math.min(5,Math.max(0,Math.ceil(a/20)-1))],'European AQI '+a+cause,['grass','birch','alder'].map(k=>[k+' pollen',h[k+'_pollen']?.[0]==null?'No coverage':h[k+'_pollen'][0]+' grains/m³']),c.lat+'°, '+c.lon+'° · '+c.time(h.time[0]+'Z'));
}
