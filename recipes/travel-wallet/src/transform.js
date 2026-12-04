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
  const base=(c.settings.currency||'GBP').toUpperCase(), amount=number(c.settings.budget??100);
  const dest=(c.settings.destination || (base==='EUR'?'USD':'EUR')).toUpperCase();
  const currencies=['GBP','EUR','USD','CAD','CHF','JPY','AUD','NZD','SEK','NOK','PLN','CZK'];
  if(!currencies.includes(base)||!currencies.includes(dest)||amount<=0)throw Error();
  if(base===dest)return board('Same currency','Select a destination different from your home currency.',[],'Settings');
  const r=await readJSON('https://api.frankfurter.dev/v1/latest?base='+base+'&symbols='+dest);
  const rate=number(r.rates[dest]);
  const money=n=>new Intl.NumberFormat('en-GB',{style:'currency',currency:dest,currencyDisplay:'code'}).format(n);
  return board(money(amount*rate),amount.toLocaleString('en-GB')+' '+base+' trip budget', [1,10,50].map(n=>[n+' '+base,money(n*rate)]),'Reference rate · '+r.date);
}
