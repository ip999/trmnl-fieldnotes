const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');
const root = path.resolve(__dirname,'..');
const catalog = require('../src/nearby-planets.json');
const source = fs.readFileSync(path.join(root,'src/observers/nearby-exoplanet-atlas.js'),'utf8');
const {position,atlas} = vm.runInNewContext(source+'\n;({position,atlas})',{Intl,Date});
const first = Date.UTC(2026,11,12);
const day = 86400000;

test('catalogue has unique names and valid measurements within the map boundary', () => {
  assert.equal(catalog.length,493);
  assert.equal(new Set(catalog.map(row=>row[0])).size,493);
  assert.equal(new Set(catalog.map(row=>row[1])).size,302);
  for (const [name,host,ra,dec,pc,period,radius,year,method] of catalog) {
    assert.ok(name && host && method && Number.isInteger(year));
    assert.ok(ra>=0 && ra<360 && Math.abs(dec)<=90 && pc>0 && period>0);
    assert.ok(radius===null || radius>0);
    const p=position(ra,dec,pc);
    assert.ok(p.distance<100);
    assert.ok(Math.abs(Math.hypot(p.x,p.y,p.z)-p.distance)<1e-7);
  }
});
test('Galactic centre direction and north Galactic pole are on the correct axes', () => {
  const centre=position(266.4051,-28.936175,1);
  assert.ok(centre.x>3.26 && Math.abs(centre.y)<0.001 && Math.abs(centre.z)<0.001);
  const pole=position(192.85948,27.12825,1);
  assert.ok(pole.z>3.26 && Math.hypot(pole.x,pole.y)<0.001);
});
test('a 493-day cycle covers every planet; local midnight changes the card', () => {
  const names=new Set();
  for (let n=0;n<catalog.length;n++) {
    const a=atlas(new Date(first+n*day),'UTC',catalog);
    assert.ok(!names.has(a.value));
    names.add(a.value);
    assert.equal((a.rows[0].marks.match(/M/g)||[]).length,301);
  }
  assert.equal(atlas(new Date(first+493*day),'UTC',catalog).value,'55 Cnc e');
  assert.notEqual(atlas(new Date(first),'America/New_York',catalog).value,'55 Cnc e');
});
test('reference values and units come from the selected solution; absent radius stays absent', () => {
  const a=atlas(new Date(first),'UTC',catalog);
  assert.equal(a.caption,'A year here lasts 17.7 hours.');
  assert.equal(a.rows[0].radius,'1.88× Earth’s radius');
  assert.equal(a.rows[0].height,'25.1 ly above the Sun');
  const nearby=catalog.findIndex(row=>row[0]==='Proxima Cen b');
  const b=atlas(new Date(first+nearby*day),'UTC',catalog);
  assert.equal(b.rows[0].radius,'');
  assert.equal(b.rows[0].distance,'4.24 light-years away');
});
