const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const code = fs.readFileSync(path.resolve(__dirname,'../recipes/meteor-shower-watch/src/transform.js'),'utf8');
const fixture = require('../fixtures/meteor-shower-watch.json');
const SunCalc = require('suncalc');
function runtime(at, latitude = 51.5, longitude = -0.12, zone = 'Europe/London') {
  class Clock extends Date { constructor(...args) { super(...(args.length ? args : [at])); } }
  const input = {trmnl:{user:{time_zone_iana:zone},plugin_settings:{custom_fields_values:{latitude,longitude}}}};
  return {Date:Clock, Intl, input};
}
function observe(...args) {
  return vm.runInNewContext(code + '\nrun(input)', runtime(...args));
}
test('London sample is dark, moonless and above the horizon at mid-hour', async () => {
  const out = await observe(fixture.date);
  assert.equal(out.value,'Geminids');
  assert.equal(out.caption,'Try 15 Dec, 01:00–02:00');
  assert.equal(out.rows[1].detail,'71° above horizon');
  for (const at of ['01:00','01:30','02:00']) {
    const time = new Date('2026-12-15T' + at + ':00Z');
    assert.ok(SunCalc.getPosition(time,51.5,-0.12).altitude < -Math.PI/10);
    assert.ok(SunCalc.getMoonPosition(time,51.5,-0.12).altitude < 0);
  }
});
test('polar summer and southern circumpolar exclusions stay unambiguous', async () => {
  assert.match((await observe('2027-07-20T00:00:00Z',78,15,'Arctic/Longyearbyen')).caption,/No dark hour/);
  assert.match((await observe('2026-12-20T00:00:00Z',-34,18,'Africa/Johannesburg')).caption,/No dark hour/);
});
test('local time labels shift without changing the sky at the observing coordinates', async () => {
  const changed = await observe(fixture.date,51.5,-0.12,'America/New_York');
  assert.equal(changed.caption,'Try 14 Dec, 20:00–21:00');
  assert.equal(changed.stamp,'America/New_York');
  assert.equal(changed.rows[1].detail,'71° above horizon');
});
test('an ended window advances across New Year and an expired calendar stops', async () => {
  assert.equal((await observe('2026-12-28T05:00:00Z')).value,'Quadrantids');
  assert.equal((await observe('2027-01-05T12:00:00Z')).value,'April Lyrids');
  assert.equal((await observe('2028-01-01T00:00:00Z')).value,'Calendar complete');
});
test('right ascension and east longitude give the expected altitude at transit', () => {
  const evaluate = expr => vm.runInNewContext(code + '\n' + expr, runtime(fixture.date));
  assert.ok(Math.abs(evaluate('radiantAltitude(Date.UTC(2000,0,1,12), 30, 0, 280.46061837, 10)') - 70) < 0.0001);
  assert.ok(Math.abs(evaluate('radiantAltitude(Date.UTC(2000,0,1,12), 0, 90, 280.46061837, 0)')) < 0.0001);
  assert.equal(evaluate('showers.length'),12);
});
