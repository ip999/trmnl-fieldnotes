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
  const calendar = Object.fromEntries(new Intl.DateTimeFormat('en', {
    timeZone: c.zone, month: '2-digit', day: '2-digit', year: 'numeric',
    hour: '2-digit', hourCycle: 'h23'
  }).formatToParts(c.now).map(part => [part.type, part.value]));
  const stamp = c.date(c.now);
  const url = 'https://en.wikipedia.org/api/rest_v1/feed/onthisday/births/' + calendar.month + '/' + calendar.day;
  const response = await readJSON(url).catch(() => null);
  const unavailable = () => board('Birthdays unavailable', 'Wikipedia’s birthday list could not be loaded. The next refresh will try again.', [], stamp);
  if (!Array.isArray(response?.births)) return unavailable();
  if (!response.births.length) return board('No birthdays listed', 'English Wikipedia has no birthdays listed for this date.', [], stamp);

  const profiles = new Map();
  const sentences = new Intl.Segmenter('en', {granularity: 'sentence'});
  for (const entry of response.births) {
    if (!Number.isInteger(entry?.year) || entry.year === 0 || typeof entry.text !== 'string') continue;
    if (!Array.isArray(entry.pages)) continue;
    for (const page of entry.pages) {
      const title = page?.titles?.normalized;
      if (typeof title !== 'string') continue;
      const name = title.replace(/ \([^()]+\)$/, '');
      // Calendar entries also link places, offices and relatives. Only use a page named by the entry.
      if (name.length > 48 || !entry.text.startsWith(name + ', ')) continue;
      const role = entry.text.slice(name.length + 2).replace(/\s*\((?:died|d\.) [^)]+\)\s*$/i, '').trim();
      if (!role || role.length > 112 || profiles.has(title)) continue;
      const year = entry.year < 0 ? Math.abs(entry.year) + ' BCE' : String(entry.year);
      const lastName = name.split(' ').at(-1);
      // A sentence must name its subject and stand on its own, including after an optional year.
      const intro = typeof page.extract === 'string' && Array.from(sentences.segment(page.extract), s => s.segment.trim())
        .find(sentence => {
          if (sentence.length > 145 || !/[.!?]$/.test(sentence)) return false;
          const subject = sentence.replace(/^(?:In|By|From) \d{3,4}, /, '');
          return (subject.startsWith(name + ' ') || (lastName.length >= 3 && subject.startsWith(lastName + ' ')))
            && /\b(became|wrote|served|founded|won|reigned|composed|invented|published|designed|discovered|directed|recorded)\b/.test(subject);
        });
      profiles.set(title, {name, year, order: entry.year, role: intro || role[0].toUpperCase() + role.slice(1),
        url: 'https://en.wikipedia.org/wiki/' + encodeURIComponent(title.replaceAll(' ', '_'))});
    }
  }
  if (!profiles.size) return unavailable();

  const people = [...profiles.values()].sort((a, b) => a.order - b.order || a.name.localeCompare(b.name));
  const count = Math.min(3, people.length);
  const picks = [];
  // Choose one person from each chronological third; the same calendar date gets new picks next year.
  const seed = Number(calendar.year) + Number(calendar.month) * 31 + Number(calendar.day);
  for (let i = 0; i < count; i++) {
    const start = Math.floor(i * people.length / count);
    const end = Math.floor((i + 1) * people.length / count);
    picks.push(people[start + (seed % (end - start))]);
  }
  const lead = picks[Math.floor(Number(calendar.hour) / 8) % count];
  const others = picks.filter(person => person !== lead);
  const result = board(lead.name, lead.role, others.map(person => [person.year, person.name]), stamp);
  result.birth_year = lead.year;
  result.article_url = lead.url;
  const month = new Intl.DateTimeFormat('en', {timeZone: c.zone, month: 'long'}).format(c.now);
  result.calendar_url = 'https://en.wikipedia.org/wiki/' + month + '_' + Number(calendar.day) + '#Births';
  result.rows.forEach((row, i) => { row.url = others[i].url; });
  return result;
}
