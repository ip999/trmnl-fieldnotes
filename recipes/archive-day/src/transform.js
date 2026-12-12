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
  const parts = new Intl.DateTimeFormat('en', {
    timeZone: c.zone, month: '2-digit', day: '2-digit', hour: '2-digit', hourCycle: 'h23'
  }).formatToParts(c.now);
  const calendar = Object.fromEntries(parts.map(part => [part.type, part.value]));
  const url = 'https://en.wikipedia.org/api/rest_v1/feed/onthisday/selected/' + calendar.month + '/' + calendar.day;
  const reply = await readJSON(url).catch(() => null);
  const unavailable = () => board('Anniversaries unavailable', 'Couldn’t load Wikipedia’s list. The next refresh will try again.', [], c.date(c.now));
  if (!Array.isArray(reply?.selected)) return unavailable();
  if (!reply.selected.length) return board('No events listed', 'Wikipedia lists no selected anniversaries for this date.', [], c.date(c.now));
  const items = reply.selected
    .filter(event => Number.isInteger(event.year) && typeof event.text === 'string' && event.text.trim() && event.pages?.[0]?.titles?.normalized)
    .sort((a, b) => a.year - b.year);
  if (!items.length) return unavailable();
  const sample = [...new Set([items[0], items[Math.floor(items.length / 2)], items.at(-1)])];
  const selected = sample[Math.floor(Number(calendar.hour) / 8) % sample.length];
  const clean = event => event.text.replace(/\s*\([^()]{0,80}\bpictured\b[^()]{0,80}\)/gi, '').trim();
  const link = event => 'https://en.wikipedia.org/wiki/' + encodeURIComponent(event.pages[0].titles.normalized.replaceAll(' ', '_'));
  const others = sample.filter(event => event !== selected);
  const result = board(String(selected.year), clean(selected), others.map(event => {
    const words = clean(event).split(/\s+/);
    return [String(event.year), words.slice(0, 28).join(' ') + (words.length > 28 ? '…' : '')];
  }), c.date(c.now));
  result.rows.forEach((row, index) => { row.url = link(others[index]); });
  result.article_url = link(selected);
  const month = new Intl.DateTimeFormat('en', {timeZone:c.zone, month:'long'}).format(c.now);
  result.calendar_url = 'https://en.wikipedia.org/wiki/Wikipedia:Selected_anniversaries/' + month + '_' + Number(calendar.day);
  return result;
}
