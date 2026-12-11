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
  const start = c.now.toISOString().slice(0, 16) + 'Z';
  const reply = await readJSON('https://api.carbonintensity.org.uk/intensity/' + start + '/fw24h').catch(() => null);
  const slots = (Array.isArray(reply?.data) ? reply.data : []).filter(slot =>
    Date.parse(slot.from) >= +c.now && Date.parse(slot.to) - Date.parse(slot.from) === 1800000 &&
    Date.parse(slot.to) <= +c.now + day && Number.isFinite(slot.intensity?.forecast)
  ).sort((a, b) => Date.parse(a.from) - Date.parse(b.from));
  const windows = [];
  for (let i = 1; i < slots.length; i++) {
    const a = slots[i - 1], b = slots[i];
    if (Date.parse(a.to) === Date.parse(b.from)) {
      windows.push({start: a.from, end: b.to, mean: (a.intensity.forecast + b.intensity.forecast) / 2});
    }
  }
  if (!windows.length) return board('Forecast unavailable', 'NESO has no complete one-hour forecast in the next 24 hours.', [], 'Great Britain');
  const first = windows[0];
  const best = windows.reduce((low, hour) => low.mean <= hour.mean ? low : hour);
  function range(hour) {
    const from = c.date(hour.start), to = c.date(hour.end);
    return from + ' ' + c.time(hour.start) + '–' + (from === to ? '' : to + ' ') + c.time(hour.end);
  }
  const saving = first.mean > 0 ? Math.round(100 * (first.mean - best.mean) / first.mean) : 0;
  const caption = saving > 0 ? saving + '% lower carbon intensity than the first available hour' :
    best === first ? 'The first available hour has the lowest forecast intensity.' : 'The two hours have similar forecast intensity.';
  return board(range(best), caption, [
    ['Best hour', Math.round(best.mean) + ' gCO₂/kWh'],
    ['First available', range(first)],
    ['First hour', Math.round(first.mean) + ' gCO₂/kWh']
  ], 'Great Britain · ' + c.zone);
}
