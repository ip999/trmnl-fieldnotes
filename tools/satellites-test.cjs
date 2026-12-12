const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root=path.resolve(__dirname,'..');
const source=fs.readFileSync(path.join(root,'recipes/satellites-in-orbit/src/transform.js'),'utf8');
const fixture=require('../fixtures/satellites-in-orbit.json');
const html=fixture.calls[0].payload;
async function read(at, state, payload) {
  let calls=0;
  class Clock extends Date {constructor(...args){super(...(args.length?args:[at]));}}
  const fetch=async url=>{
    assert.equal(url,fixture.calls[0].url);
    calls++;
    if(!payload) throw Error('offline');
    return {ok:true,text:async()=>payload};
  };
  const out=await vm.runInNewContext(source+'\nrun({trmnl:{state}})',{Intl,Date:Clock,fetch,AbortSignal,state});
  return {out,calls};
}
test('independent active, other payload and debris counts add up to the catalogued total',async()=>{
  const {out,calls}=await read(fixture.date,{},html);
  assert.equal(calls,1);
  assert.equal(out.value,'17,688');
  assert.deepEqual(Array.from(out.rows,r=>r.detail),['17,688','3,058','14,981']);
  assert.equal(out.stamp,'12 Dec 2026');
  assert.ok(Math.abs(out.rows.reduce((s,r)=>s+Number(r.width),0)-100)<0.01);
});
test('same UTC day reuses the verified reading and the next failure preserves its actual date',async()=>{
  const first=await read(fixture.date,{},html);
  const again=await read('2026-12-12T23:30:00Z',first.out.trmnl_state,null);
  assert.equal(again.calls,0);
  const later=await read('2026-12-13T00:30:00Z',again.out.trmnl_state,null);
  assert.equal(later.calls,1);
  assert.equal(later.out.stamp,'Last available · 12 Dec 2026');
  const retry=await read('2026-12-13T05:00:00Z',later.out.trmnl_state,html);
  assert.equal(retry.calls,0);
  assert.equal(retry.out.value,'17,688');
});
test('invalid headers, future source dates and inconsistent totals are never presented as counts',async()=>{
  for(const broken of [null,html.replace('On Orbit','All Objects'),html.replace('2026 December 12','2027 December 12'),html.replace('35,727','37,000'),html.replace('17,688','22,000')]){
    const {out}=await read(fixture.date,{},broken);
    assert.equal(out.value,'Count unavailable');
    assert.equal(out.rows.length,0);
  }
});
