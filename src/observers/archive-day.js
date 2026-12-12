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
