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

const launchCatalogue = 'https://planet4589.org/space/gcat/tsv/launch/launch.tsv';
const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

async function observe(c) {
  const unavailable = () => board('Launch log unavailable', 'The next refresh will check the worldwide launch catalogue again.', [], 'GCAT · J. McDowell');
  try {
    const response = await fetch(launchCatalogue, {headers:{Range:'bytes=-500000'}, signal:AbortSignal.timeout(12000)});
    const range = /^bytes (\d+)-(\d+)\/(\d+)$/.exec(response.headers.get('content-range') || '');
    if (response.status !== 206 || !range || Number(range[2]) + 1 !== Number(range[3]) || Number(range[2]) - Number(range[1]) >= 500000) return unavailable();
    const published = Date.parse(response.headers.get('last-modified'));
    if (!Number.isFinite(published)) return unavailable();
    // Compare complete UTC dates. An archive published part-way through today is still incomplete.
    const cutoff = new Date(Math.floor(Math.min(+c.now, published) / day) * day - day);
    const year = cutoff.getUTCFullYear();
    const month = cutoff.getUTCMonth(), date = cutoff.getUTCDate();
    const pastDay = Math.min(date, new Date(Date.UTC(year - 1, month + 1, 0)).getUTCDate());
    const previousEnd = Date.UTC(year - 1, month, pastDay);
    const starts = [Date.UTC(year - 1, 0, 1), Date.UTC(year, 0, 1)];
    const daily = [[], []], seen = new Set();
    let earliest = Infinity;
    const lines = (await response.text()).split('\n');
    if (Number(range[1]) > 0) lines.shift(); // The byte range can start inside a row.
    for (const line of lines) {
      const fields = line.split('\t');
      if (fields.length < 27) continue;
      const tag = fields[0].trim();
      const match = /^(\d{4})\s+([A-Z][a-z]{2})\s+(\d{1,2})(?:\D|$)/.exec(fields[2].trim());
      if (!match || !months.includes(match[2])) continue;
      const y = Number(match[1]), m = months.indexOf(match[2]), d = Number(match[3]);
      const at = Date.UTC(y, m, d);
      if (new Date(at).getUTCDate() !== d) continue;
      earliest = Math.min(earliest, at);
      if (y < year - 1 || y > year || at > (y === year ? +cutoff : previousEnd)) continue;
      // O = orbital, D = deep space. S/F/U include partial or unknown outcomes after liftoff.
      // E, A and Z records mark pad explosions, pre-launch aborts and non-launches.
      if (!/^[OD][SFU]\d*$/.test(fields[26].trim()) || !tag || seen.has(tag)) continue;
      seen.add(tag);
      daily[y - year + 1].push(at);
    }
    if (earliest >= starts[0] || !daily[0].length && month > 0) return unavailable();
    const totals = daily.map(events => events.length);
    const step = Math.max(1, 10 ** Math.floor(Math.log10(Math.max(1, ...totals)))/2);
    const top = Math.max(step, Math.ceil(Math.max(...totals) / step) * step);
    const elapsed = Math.max(1, (+cutoff - starts[1]) / day + 1);
    const series = daily.map((events, i) => {
      const points = ['0,100'];
      for (let m = 0; m <= month; m++) {
        const end = m === month ? (i ? +cutoff : previousEnd) : Date.UTC(year - 1 + i, m + 1, 0);
        const chartDay = m === month ? elapsed : (Date.UTC(year, m + 1, 0) - starts[1]) / day + 1;
        const n = events.filter(at => at <= end).length;
        points.push(Math.round(chartDay / elapsed * 400) + ',' + (100 - n / top * 100).toFixed(2));
      }
      return points.join(' ');
    });
    const delta = totals[1] - totals[0];
    const stamp = date + ' ' + months[month] + ' ' + year;
    const result = board(totals[1] + ' attempts', delta ? Math.abs(delta) + (delta > 0 ? ' more' : ' fewer') + ' than by this date in ' + (year - 1) + '.' : 'Level with this date in ' + (year - 1) + '.', [], stamp);
    result.chart = {year, previous:year - 1, current_total:totals[1], previous_total:totals[0], current_line:series[1], previous_line:series[0], top};
    return result;
  } catch { return unavailable(); }
}
