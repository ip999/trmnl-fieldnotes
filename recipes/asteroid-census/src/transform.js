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
  const unavailable = () => board('Census unavailable', 'The next refresh will check NASA’s discovery totals again.', [], 'NASA/JPL CNEOS');
  const feed = await readJSON('https://cneos.jpl.nasa.gov/stats/nea_vs_time.json').catch(() => null);
  if (!Array.isArray(feed?.[1])) return unavailable();
  const series = ['All','140m+','1km+'].map(name => feed[1].find(item => item.name === name)?.data);
  for (const points of series) {
    if (!Array.isArray(points) || !points.length || points.some((point,i) =>
      !Array.isArray(point) || !Number.isFinite(point[0]) || !Number.isSafeInteger(point[1]) || point[1]<0 ||
      (i>0 && (point[0]<=points[i-1][0] || point[1]<points[i-1][1])))) return unavailable();
  }
  const [all,large,giant] = series;
  const [end,total] = all[all.length-1];
  const date = new Date(end);
  if (!Number.isFinite(date.getTime()) || end>c.now.getTime() || !total) return unavailable();
  const start = c.settings.history==='decade' ? Date.UTC(date.getUTCFullYear()-10,date.getUTCMonth(),date.getUTCDate()) : Date.UTC(2000,0,1);
  if (start>=end || series.some(points=>points[0][0]>start || points[points.length-1][0]>end)) return unavailable();
  const largeCount = large[large.length-1][1], giantCount = giant[giant.length-1][1];
  if (giantCount>largeCount || largeCount>total) return unavailable();
  const format = n => n.toLocaleString('en-US');
  const calendar = time => new Date(time).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});
  const stamp = calendar(end);
  const result = board(format(total),'Known near-Earth asteroids',[
    ['About 140 m or larger',format(largeCount)],['About 1 km or larger',format(giantCount)]
  ],stamp);
  const magnitude = 10**Math.floor(Math.log10(total));
  const ceiling = Math.ceil(total/magnitude)*magnitude;
  // Use the last observation available at each quarter boundary, plus the exact endpoints.
  // The two source series have different observation dates.
  const times = [start];
  const first = new Date(start);
  for (let month = Math.floor(first.getUTCMonth()/3)*3+3;;month+=3) {
    const at = Date.UTC(first.getUTCFullYear(),month,1);
    if (at>=end) break;
    times.push(at);
  }
  times.push(end);
  function coordinates(points) {
    let i=0;
    return times.map(at=>{
      while (i+1<points.length && points[i+1][0]<=at) i++;
      const x=Math.round(1000*(at-start)/(end-start)), y=Math.round(1000*(1-points[i][1]/ceiling));
      return x+','+y;
    }).join(' ');
  }
  const ticks = [];
  const step = c.settings.history==='decade'?5:10;
  for (let year = first.getUTCFullYear()+1; year<date.getUTCFullYear(); year++) {
    if (year%step) continue;
    const fraction = (Date.UTC(year,0,1)-start)/(end-start);
    if (fraction>0.18 && fraction<0.77) ticks.push({year,percent:+(fraction*100).toFixed(2)});
  }
  const anniversary = Date.UTC(date.getUTCFullYear()-1,date.getUTCMonth(),date.getUTCDate());
  const previous = all.filter(point=>point[0]<=anniversary).at(-1);
  result.chart = {all:coordinates(all),large:coordinates(large),max:format(ceiling),ticks,
    growth:previous?'Net gain of '+format(total-previous[1])+' since '+calendar(previous[0]):'',
    start:first.toLocaleDateString('en-GB',{month:'short',year:'numeric',timeZone:'UTC'})};
  return result;
}
