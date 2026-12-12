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
async function runAtLocation(input) {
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

async function forecast(c,count=1) {
  const {lat,lon,now,state}=c;
  const location=lat.toFixed(3)+','+lon.toFixed(3);
  let cache=state.forecast;
  if(cache?.location!==location || !Array.isArray(cache.hours))cache=null;
  if(!cache || +now>=cache.expires){
    const url='https://api.met.no/weatherapi/locationforecast/2.0/compact?lat='+lat.toFixed(3)+'&lon='+lon.toFixed(3);
    const headers={'User-Agent':'TRMNL-Fieldnotes/1.0 (https://github.com/ip999)'};
    if(cache?.modified)headers['If-Modified-Since']=cache.modified;
    const response=await fetch(url,{headers,signal:AbortSignal.timeout(10000)});
    if(!response.ok && !(cache && response.status===304))throw Error('Forecast unavailable');
    const expires=Date.parse(response.headers?.get('expires')) || +now+3600000;
    if(response.status===304)cache={...cache,expires};
    else {
      const data=await response.json();
      const hours=data.properties.timeseries.filter(p=>p.data.next_1_hours && Date.parse(p.time)>+now-3600000).slice(0,48).map(p=>{
        const d=p.data.instant.details;
        return [p.time,number(d.air_temperature),number(d.relative_humidity),number(d.wind_speed),number(d.cloud_area_fraction),number(p.data.next_1_hours.details.precipitation_amount)];
      });
      cache={location,expires,modified:response.headers?.get('last-modified')||'',hours};
    }
  }
  c.nextState.forecast=cache;
  const hours=cache.hours.filter(h=>Date.parse(h[0])>+now-3600000).slice(0,count);
  if(hours.length!==count || Date.parse(hours[0][0])>+now || hours.some((h,i)=>i>0 && Date.parse(h[0])-Date.parse(hours[i-1][0])!==3600000))throw Error('Incomplete forecast window');
  return hours.map(([at,temp,humidity,wind,cloud,rain])=>({at,temp,humidity,wind,cloud,rain}));
}
// Approximate solar altitude, including longitude and the equation of time.
function altitude(at,lat,lon) {
  const d=new Date(at), rad=Math.PI/180, n=(d-Date.UTC(d.getUTCFullYear(),0,1))/day+1;
  const b=2*Math.PI*(n-81)/364, eq=9.87*Math.sin(2*b)-7.53*Math.cos(b)-1.5*Math.sin(b);
  const h=(d.getUTCHours()+d.getUTCMinutes()/60+lon/15+eq/60-12)*15*rad;
  const dec=23.44*rad*Math.sin(2*Math.PI*(284+n)/365);
  return Math.asin(Math.sin(lat*rad)*Math.sin(dec)+Math.cos(lat*rad)*Math.cos(dec)*Math.cos(h))/rad;
}

async function observe(c) {
  const hours = await forecast(c, 6).catch(() => null);
  if (!hours) return board('Forecast unavailable', 'MET Norway has not supplied six consecutive hourly forecasts for this location.', [], 'Next refresh will retry');
  const rain = hours.reduce((sum, hour) => sum + hour.rain, 0);
  const cold = Math.min(...hours.map(hour => hour.temp));
  const drying = hours.every(hour => hour.rain === 0 && hour.humidity < 75 && hour.wind >= 1 && altitude(hour.at, c.lat, c.lon) > 0);
  const run = hours.find(hour => hour.temp >= 5 && hour.temp <= 20 && hour.rain < 0.2 && hour.wind < 7);
  const answers = {
    umbrella: [rain >= 0.2 ? 'Take an umbrella' : 'Umbrella optional', rain.toFixed(1) + ' mm of rain forecast'],
    laundry: [drying ? 'Hang it outside' : 'Dry laundry indoors', drying ? 'Six dry daylight hours with a breeze' : 'No six-hour stretch of dry, breezy daylight'],
    layers: [cold < 8 ? 'Warm coat' : cold < 16 ? 'Light layer' : 'Short sleeves', 'Forecast low of ' + Math.round(cold) + '°C'],
    jog: [run ? (Date.parse(run.at) <= +c.now ? 'Jog this hour' : 'Jog at ' + c.time(run.at)) : 'No mild, dry hour',
      run ? Math.round(run.temp) + '°C, ' + run.rain.toFixed(1) + ' mm rain and ' + run.wind.toFixed(1) + ' m/s wind' : 'No hour meets the temperature, rain and wind limits']
  };
  const labels = {umbrella: 'Umbrella', laundry: 'Laundry', layers: 'Layers', jog: 'Jogging'};
  const choice = String(c.settings.focus || '').toLowerCase();
  const focus = Object.hasOwn(answers, choice) ? choice : 'umbrella';
  const rows = Object.entries(answers).filter(([key]) => key !== focus).map(([key, answer]) => [labels[key], answer[0]]);
  const end = Date.parse(hours.at(-1).at) + 3600000;
  return board(answers[focus][0], labels[focus] + ' · ' + answers[focus][1], rows, 'Through ' + c.date(end) + ' ' + c.time(end));
}

// TRMNL's location picker sends a comma-separated pair. Older installs have two numeric fields.
async function run(input) {
  const trmnl = input?.trmnl || {};
  const plugin = trmnl.plugin_settings || {};
  const settings = plugin.custom_fields_values || {};
  if (settings.location == null || settings.location === '') return runAtLocation(input);
  const pair = typeof settings.location === 'string' ? settings.location.split(',').map(part => part.trim()) : [];
  if (pair.length !== 2 || pair.some(part => !part || !Number.isFinite(Number(part)))
      || Math.abs(Number(pair[0])) > 90 || Math.abs(Number(pair[1])) > 180) {
    return board('Choose a location', 'Open the recipe settings and choose a place on the map.', [], 'Location needed');
  }
  return runAtLocation({ ...input, trmnl: { ...trmnl, plugin_settings: { ...plugin,
    custom_fields_values: { ...settings, latitude: pair[0], longitude: pair[1] }
  }}});
}
