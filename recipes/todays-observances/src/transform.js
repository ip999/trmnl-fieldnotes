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

// Use the source's full date entry when no linked article names the observance.
// The first article can be a country, person or general topic instead.
async function observe(c) {
  const parts = new Intl.DateTimeFormat('en', {
    timeZone: c.zone, month: '2-digit', day: '2-digit'
  }).formatToParts(c.now);
  const date = Object.fromEntries(parts.map(part => [part.type, part.value]));
  const url = 'https://en.wikipedia.org/api/rest_v1/feed/onthisday/holidays/' + date.month + '/' + date.day;
  const feed = await readJSON(url).catch(() => null);
  const stamp = c.date(c.now);
  if (!Array.isArray(feed?.holidays)) {
    return board('Calendar unavailable', 'Couldn’t load Wikipedia’s observances for this date. The next refresh will try again.', [], stamp);
  }
  const month = new Intl.DateTimeFormat('en', {timeZone:c.zone, month:'long'}).format(c.now);
  const dateArticle = 'https://en.wikipedia.org/wiki/' + month + '_' + Number(date.day) + '#Holidays_and_observances';
  const articleUrl = title => 'https://en.wikipedia.org/wiki/' + encodeURIComponent(title.replaceAll(' ', '_'));
  const picked = new Map();
  for (const entry of feed.holidays) {
    if (typeof entry?.text !== 'string') continue;
    const lines = entry.text.split(/\n+/).map(line => line.trim()).filter(Boolean);
    if (!lines.length) continue;
    const name = lines.at(-1);
    if (/\(Eastern Orthodox liturgics\)$/i.test(name)) continue; // A date-index link, not an individual observance.
    const feast = /christian feast day/i.test(lines[0]) && lines.length > 1;
    const parent = lines.length > 1 && !feast ? lines.slice(0, -1).join(' ').replace(/[,;:]?\s*(?:and its related observances)?[:;]?$/i, '').trim() : '';
    const match = name.match(/^(.+)\s+\(([^()]+)\)$/);
    const entryName = match ? match[1].trim() : name;
    const split = entryName.match(/^(.{3,60}?), (celebrat(?:es|ing)|commemorat(?:es|ing)|the day when) (.+)$/i);
    const title = split ? split[1] : entryName;
    const note = match ? match[2].trim() : '';
    const pages = Array.isArray(entry.pages) ? entry.pages : [];
    const article = pages.find(page => page?.titles?.normalized?.toLowerCase() === name.toLowerCase())
      || pages.find(page => page?.titles?.normalized?.toLowerCase() === title.toLowerCase());
    const description = typeof article?.description === 'string' ? article.description.trim() : '';
    const extract = typeof article?.extract === 'string' ? article.extract.trim() : '';
    const opening = extract.match(/^(.{20,165}?[.!?])(?:\s+[A-Z“"]|$)/u)?.[1];
    const detail = split ? split[2] + ' ' + split[3] : opening || description;
    const context = [feast ? 'Christian feast day' : parent, note && !detail?.toLowerCase().includes(note.toLowerCase()) ? note : '', detail].filter(Boolean);
    const key = [parent, feast, name.toLowerCase()].join('|');
    if (!picked.has(key)) picked.set(key, {
      title, note, context: context.join(' · '), url: article ? articleUrl(article.titles.normalized) : dateArticle,
      // Lead with a concise named celebration and a matching explanatory article where possible.
      rank: (feast ? 8 : 0) + (title.length > 64 ? 4 : 0) + (description ? 0 : 2) + (note || parent ? 0 : 1)
    });
  }
  const entries = [...picked.values()].sort((a, b) => a.rank - b.rank);
  if (!entries.length) return board('No observances listed', 'No named observance was available in Wikipedia’s list for this date.', [], stamp);
  const [lead, ...rest] = entries;
  const others = rest.filter(entry => entry.title !== lead.title).slice(0, 2);
  const result = board(lead.title, lead.context || 'Listed in Wikipedia’s calendar for ' + stamp + '.',
    others.map(entry => ['Also today', entry.title + (entry.note ? ' · ' + entry.note : '')]), stamp);
  result.rows.forEach((row, i) => { row.url = others[i].url; });
  result.calendar_url = dateArticle;
  result.article_url = lead.url;
  return result;
}
