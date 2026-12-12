// Test decisions independently of the default screenshot fixtures.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const test = require('node:test');
const vm = require('node:vm');

function fixture(slug) {
  return JSON.parse(fs.readFileSync('fixtures/' + slug + '.json'));
}

async function run(slug, {settings = {}, respond, at, state, zone = 'UTC'} = {}) {
  const recorded = fixture(slug);
  const now = at || recorded.date;
  class Clock extends Date {
    constructor(...args) { super(...(args.length ? args : [now])); }
    static now() { return Date.parse(now); }
  }
  const requests = [];
  async function fetch(url) {
    requests.push(url);
    const payload = respond ? await respond(url) : recorded.calls.find(call => call.url === url)?.payload;
    if (payload == null) throw Error('No matching response');
    return {ok: true, json: async () => structuredClone(payload), text: async () => payload};
  }
  const input = {trmnl: {state, user: {time_zone_iana: zone}, plugin_settings: {custom_fields_values: settings}}};
  const code = fs.readFileSync('recipes/' + slug + '/src/transform.js', 'utf8');
  const result = await vm.runInNewContext(code + '\nrun(input)', {input, fetch, Date: Clock, Intl, AbortSignal, URL});
  return {result, requests};
}

const midnight = '2026-12-03T00:00:00Z';
function forecast(cloud) {
  return {forecast: {location: '51.500,-0.120', expires: Date.parse(midnight) + 86400000,
    hours: Array.from({length: 24}, (_, i) => [
      new Date(Date.parse(midnight) + i * 3600000).toISOString(), 15, 100, 1, cloud(i), 0
    ])
  }};
}

test('personal sensitivity changes the frizz estimate for the same dew point', async () => {
  const base = {at: midnight, state: forecast(() => 0)};
  const sensitive = await run('frizz-watch', {...base, settings: {sensitivity: 'Sensitive'}});
  const tolerant = await run('frizz-watch', {...base, settings: {sensitivity: 'tolerant'}});
  assert.equal(sensitive.result.value, 'High frizz risk');
  assert.equal(tolerant.result.value, 'Low frizz risk');
  assert.equal(new Set(sensitive.result.rows.map(r => r.label)).size, 3);
});

test('isolated hours do not qualify for dark sky, the window and Moon share a date', async () => {
  const no = await run('dark-sky-window', {at: midnight, state: forecast(i => i % 2 ? 100 : 0)});
  assert.equal(no.result.value, 'No 2-hour window');
  const yes = await run('dark-sky-window', {at: midnight, state: forecast(i => i < 3 ? 5 : 100)});
  assert.equal(yes.result.value, 'Window open now');
  assert.match(yes.result.caption, /00:00–03:00 · 3h 0m/);
  assert.match(yes.result.rows[1].detail, /horizon/);
  assert.match(yes.result.rows[2].detail, /^\d+%$/);
});

test('weather focus from TRMNL form selections accepts the displayed case', async () => {
  const {result} = await run('weather-verdict', {at:midnight, state:forecast(()=>0), settings:{focus:'Jog'}});
  assert.equal(result.value,'Jog this hour');
  assert.match(result.caption,/15°C.*0.0 mm.*1.0 m\/s/);
});

test('Cleaner Hour recommends the first complete hour when later starts have higher intensity', async () => {
  const data = [10, 20, 40, 80].map((forecast, index) => {
    const from = Date.parse('2026-12-03T09:00Z') + index * 1800000;
    return {from: new Date(from).toISOString(), to: new Date(from + 1800000).toISOString(), intensity: {forecast}};
  });
  const {result} = await run('grid-window', {at:'2026-12-03T08:50Z', respond: () => ({data})});
  assert.equal(result.value, 'Today at 09:00');
  assert.equal(result.caption, 'Start a one-hour wash then. Waiting longer won’t lower the forecast CO₂ per kWh.');
});

test('GB grid forecast labels both dates across midnight and ignores gapped slots', async () => {
  const slots = [
    ['2026-12-03T21:30Z','2026-12-03T22:00Z',100],
    ['2026-12-03T22:00Z','2026-12-03T22:30Z',100],
    ['2026-12-03T23:30Z','2026-12-04T00:00Z',20],
    ['2026-12-04T00:00Z','2026-12-04T00:30Z',20]
  ].map(([from,to,forecast])=>({from,to,intensity:{forecast}}));
  const {result} = await run('grid-window',{at:'2026-12-03T21:12Z',respond:()=>({data:slots})});
  assert.equal(result.value,'Today at 23:30');
  assert.match(result.caption,/starting at 21:30 on 3 Dec/);
  assert.deepEqual(Array.from(result.rows), []);
  assert.match(result.caption,/80%/);
  assert.match(result.caption,/CO₂ per kWh/);
  for(const [later,comparison] of [[100,/Waiting longer won’t lower/],[99.8,/about the same CO₂ per kWh/]]) {
    const close=slots.map((slot,i)=>({...slot,intensity:{forecast:i<2?100:later}}));
    const {result: alternative}=await run('grid-window',{at:'2026-12-03T21:12Z',respond:()=>({data:close})});
    assert.match(alternative.caption,comparison);
  }
});

test('anniversary query uses the local month and day; caption strips photograph notes', async () => {
  const payload={selected:[{year:1900,text:'The author (pictured in 1890) visited Paris.',pages:[{titles:{normalized:'Paris'}}]}]};
  const {result,requests}=await run('archive-day',{at:'2026-12-04T02:00Z',zone:'America/New_York',respond:()=>payload});
  assert.match(requests[0],/\/12\/03$/);
  assert.equal(result.caption,'The author visited Paris.');
});

test('an empty anniversary list is distinguishable from an unreachable or malformed one', async () => {
  for (const payload of [null, {}, {selected:[{year:1900}]}]) {
    const {result} = await run('archive-day', {respond:()=>payload});
    assert.equal(result.value, 'Anniversaries unavailable');
  }
  const {result} = await run('archive-day', {respond:()=>({selected:[]})});
  assert.equal(result.value, 'No events listed');
});

test('asteroid comparison uses kilometres and mean lunar distances', async () => {
  const {result} = await run('close-approaches', {respond: () => ({count: '1', fields: ['des','dist','cd'],
    data: [['Example','0.01','2026-Dec-04 22:00']]})});
  assert.equal(result.value, '1,495,979 km');
  assert.match(result.caption, /3.9 times the mean lunar distance/);
});

test('solar bins retain the peak, gaps and tenfold classes', async () => {
  const records = [['06:15',1e-6],['06:16',1e-7],['06:17',1e-5],['12:00',1e-6]]
    .map(([time, flux]) => ({time_tag: '2026-12-03T'+time+':00Z', energy:'0.1-0.8nm', satellite:18, flux}));
  const {result} = await run('solar-flux', {at: '2026-12-03T14:00:00Z', respond: () => records});
  assert.equal(result.value,'C1.0');
  assert.equal(result.rows[0].detail,'M1.0');
  assert.match(result.stamp,/Stale/);
  assert.deepEqual(Array.from(result.bars.slice(0,3)),[45,65,0]);
  assert.equal(result.bars[23],45);
});

test('grid comparison requires all seven comparable slots and survives an outage', async () => {
  const calls = fixture('grid-mix').calls;
  const current = {data: {from: calls[0].payload.data.from, generationmix: [{fuel:'wind',perc:40},{fuel:'imports',perc:60}]}};
  const historical = calls[1].payload.data.map(r => ({...r, generationmix:[{fuel:'wind',perc:20}]}));
  for (const [history, expected] of [[historical,/20.0 percentage points above/],[historical.slice(1),/unavailable/],[null,/unavailable/]]) {
    const {result} = await run('grid-mix', {respond: url => url === calls[0].url ? current : history && {data: history}});
    assert.equal(result.value,'40.0%');
    assert.match(result.rows[0].detail,expected);
    assert.equal(result.composition.find(g => g.name === 'Imports').value,60);
  }
});

test('river ranges support singleton measures and stay on their own datum', async () => {
  const id = '2642-level-stage-i-15_min-mASD';
  const meta = {items:{stageScale:{typicalRangeLow:1,typicalRangeHigh:2},measures:{'@id':'http://ea/'+id,qualifier:'Stage'}}};
  const respond = url => url.includes('/stations/') ? meta : {items:[{dateTime:midnight,value:2.2}]};
  const named = await run('river-trace', {settings:{gauge:'worcester'},respond});
  assert.match(named.result.caption,/Worcester.*Above usual range/);
  assert.ok(named.requests.some(url => url.includes(id)));
  const other = await run('river-trace', {settings:{measure:id.replace('mASD','mAOD')},respond});
  assert.match(other.result.caption,/range unavailable/);
  assert.equal(other.result.rows[2].detail,'metres above Ordnance Datum');
});

test('travel lead honours destination minor units and prevents same-currency lookups', async () => {
  const yen = await run('travel-wallet', {settings:{budget:40,destination:'JPY'}, respond:()=>({rates:{JPY:180.125},date:'2026-12-03'})});
  assert.equal(yen.result.value.replace(/\s/g,' '),'JPY 7,205');
  const same = await run('travel-wallet',{settings:{destination:'GBP'}});
  assert.equal(same.result.value,'Same currency');
  assert.equal(same.requests.length,0);
});

test('air distinguishes tied components and selects the customer endpoint only with credentials', async () => {
  const setup = await run('air-and-pollen',{settings:{access:'commercial'}});
  assert.equal(setup.result.value,'Add customer key');
  assert.equal(setup.requests.length,0);
  const hourly = {time:['2026-12-03T12:00'],european_aqi:[31],european_aqi_pm10:[31],european_aqi_pm2_5:[31],grass_pollen:[0]};
  const paid = await run('air-and-pollen',{settings:{access:'commercial',api_key:'fixture only'},respond:()=>({hourly})});
  assert.match(paid.result.caption,/PM2\.5 \/ PM10/);
  assert.equal(new URL(paid.requests[0]).hostname,'customer-air-quality-api.open-meteo.com');
  assert.equal(new URL(paid.requests[0]).searchParams.get('apikey'),'fixture only');
  assert.equal(paid.result.rows[0].detail,'0 grains/m³');
  assert.equal(paid.result.rows[1].detail,'No coverage');
});

test('each anniversary rotates into the lead with its reference', async () => {
  const seen = new Set();
  for (const hour of ['00','08','16']) {
    const {result} = await run('archive-day', {at:'2026-12-03T'+hour+':00:00Z'});
    seen.add(result.article_url);
    assert.equal(result.rows.length,2);
    assert.ok(result.rows.every(r => r.detail.split(' ').length > 3 && r.url.startsWith('https://en.wikipedia.org/wiki/')));
  }
  assert.equal(seen.size,3);
});

test('anniversaries pick their eight-hour slot in the device time zone', async () => {
  const selected=[1900,1950,2000].map(year=>({year,text:'Event in '+year,pages:[{titles:{normalized:'Event '+year}}]}));
  const runInZone = zone => run('archive-day',{at:'2026-12-03T07:00:00Z',zone,respond:()=>({selected})});
  const [london,tokyo] = await Promise.all([runInZone('Europe/London'),runInZone('Asia/Tokyo')]);
  assert.equal(london.result.value,'1900');
  assert.equal(tokyo.result.value,'2000');
  assert.equal(tokyo.result.calendar_url,'https://en.wikipedia.org/wiki/Wikipedia:Selected_anniversaries/December_3');
});

test('Anthropic respects category, publication order and repetitive IPO notices', async () => {
  const security = await run('anthropic-news',{settings:{news_category:'Security'}});
  assert.match(security.result.caption,/Security/);
  const none = await run('anthropic-news',{settings:{news_category:'unlisted'}});
  assert.equal(none.result.value,'No recent headlines');
  const {result} = await run('anthropic-news');
  const names = [result.value,...result.rows.map(r => r.label)];
  assert.equal(names.filter(title => /initial public offering|\bIPO\b/i.test(title)).length,1);
});

test('AISI keeps the original link and QR during article-page failure', async () => {
  const [index] = fixture('aisi-news').calls;
  const {result} = await run('aisi-news',{respond:url => url === index.url ? index.payload : null});
  assert.match(result.article_url,/^https:\/\/www\.aisi\.gov\.uk\/research\//);
  assert.match(result.qr,/^data:image\/gif;base64,/);
  assert.match(result.caption,/Model Transparency/);
  assert.notEqual((await run('aisi-news')).result.caption,result.caption);
});

test('METR gives priority to the publisher description and tolerates missing summaries', async () => {
  const feed = text => '<rss><channel><item><title>Paper</title><pubDate>Wed, 02 Dec 2026 00:00:00 GMT</pubDate>'+text+'</item></channel></rss>';
  const {result} = await run('metr-news',{respond:()=>feed('<description>A measured result.</description><content:encoded>Other text.</content:encoded>')});
  assert.equal(result.caption,'A measured result.');
  assert.match((await run('metr-news',{respond:()=>feed('')})).result.caption,/Published 2026-12-02/);
});

test('observances use the local date and avoid unrelated geography links', async () => {
  const slug = 'todays-observances';
  const {result, requests} = await run(slug, {
    at: '2026-01-01T01:00:00Z', zone: 'America/New_York',
    respond: () => ({holidays: [
      {text:'Lantern Festival (Example City)', pages:[{titles:{normalized:'Example City'}, description:'A city'}]},
      {text:'December 31 (Eastern Orthodox liturgics)', pages:[]}
    ]})
  });
  assert.match(requests[0], /holidays\/12\/31$/);
  assert.equal(result.value, 'Lantern Festival');
  assert.equal(result.caption, 'Example City');
  assert.match(result.article_url, /December_31#Holidays_and_observances$/);
  assert.equal(result.rows.length, 0);
});

test('observances retain faith and location context and distinguish empty and unavailable lists', async () => {
  const slug = 'todays-observances';
  const {result} = await run(slug, {respond: () => ({holidays:[{text:'Christian feast day:\nSt Example (Example Town)', pages:[]}]})});
  assert.equal(result.value, 'St Example');
  assert.equal(result.caption, 'Christian feast day · Example Town');
  assert.equal((await run(slug, {respond: () => ({holidays:[]})})).result.value, 'No observances listed');
  assert.equal((await run(slug, {respond: () => ({error:'busy'})})).result.value, 'Calendar unavailable');
});

test('location picker takes precedence, accepts zero, and preserves legacy coordinates', async () => {
  for (const slug of ['weather-verdict', 'frizz-watch', 'dark-sky-window']) {
    const collected = async settings => (await run(slug, {settings, respond: () => null})).requests[0];
    assert.equal(await collected({location:'0, 0', latitude:20, longitude:30}), await collected({latitude:0, longitude:0}));
    assert.notEqual(await collected({location:'0, 0'}), await collected({}));
    assert.equal(await collected({location:'', latitude:40, longitude:-70}), await collected({latitude:40, longitude:-70}));
    assert.equal(await collected({location:'51.5,-0.12'}), await collected({}));
  }
  const args = {at:'2026-12-11T00:00:00Z'};
  const old = await run('meteor-shower-watch',{...args,settings:{latitude:-33,longitude:151}});
  const picked = await run('meteor-shower-watch',{...args,settings:{location:'-33,151'}});
  assert.deepEqual(JSON.parse(JSON.stringify(picked.result)),JSON.parse(JSON.stringify(old.result)));
  for (const location of ['1,2,3','0,','100,0','0,-200','bad,1',{}]) {
    const {result, requests} = await run('weather-verdict',{settings:{location}});
    assert.equal(result.value,'Choose a location');
    assert.equal(requests.length,0);
  }
});
