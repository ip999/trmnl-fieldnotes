const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const raw = fs.readFileSync('recipes/the-space-race/src/transform.js','utf8');
const fixture = require('../fixtures/the-space-race.json');

function row(id, date, code) {
  const fields=Array(27).fill('');
  fields[0]=id;
  fields[2]=date;
  fields[26]=code;
  return fields.join('\t');
}

async function calculate(lines, published, status=206, range='bytes 100-1099/1100') {
  const now = new Date(published);
  class Clock extends Date {
    constructor(...args){super(...(args.length ? args : [+now]));}
  }
  const fetch=async (url, options)=>{
    assert.equal(url, fixture.calls[0].url);
    assert.deepEqual(Object.keys(options.headers),['Range']);
    assert.equal(options.headers.Range,'bytes=-500000');
    return {status, headers:{get:key=>key==='content-range'?range:published},text:async()=>lines.join('\n')};
  };
  return vm.runInNewContext(raw+'\nrun({})',{Date:Clock,Intl,AbortSignal,fetch});
}

test('counts liftoffs once, including partial failures and deep-space missions',async()=>{
  const past=row('2022-old','2022 Dec 29','OS');
  const result=await calculate(['start of partial line',past,row('2023-1','2023 Jan 1','OS'),row('2024-1','2024 Jan 1','DS'),
    row('2024-1','2024 Jan 1','DS'),row('2024-F01','2024 Jan 2','OF20'),row('2024-early','2024 Jan 1','OE'),
    row('2024-abort','2024 Jan 2','OA'),row('2024-other','2024 Jan 3','SS'),row('2024-future','2024 Jan 5','OS')], '2024-01-05T22:15:00Z');
  assert.equal(result.chart.current_total,2);
  assert.equal(result.chart.previous_total,1);
  assert.equal(result.stamp,'4 Jan 2024');
});

test('29 February compares with the previous 28 February and chart paths share endpoints',async()=>{
  const result=await calculate(['partial',row('2022-old','2022 Dec 31','OS'),
    row('2023-1','2023 Feb 28','OS'),row('2023-2','2023 Mar 1','OS'),row('2024-1','2024 Feb 29','DS')],'2024-03-01T12:00:00Z');
  assert.equal(result.chart.current_total,1);
  assert.equal(result.chart.previous_total,1);
  assert.equal(result.stamp,'29 Feb 2024');
  assert.equal(result.chart.current_line,result.chart.previous_line);
});

test('rejects incomplete history, a response without byte-range support, and invalid date metadata',async()=>{
  const rows=['partial',row('2026-1','2026 Jan 3','OS')];
  for (const [date,status,range] of [['2026-08-01',206],['2026-08-01',200],['invalid',206],['2026-08-01',206,'bytes 0-99/200']]){
    const data=await calculate(rows,date,status,range);
    assert.equal(data.value,'Launch log unavailable');
    assert.equal(data.chart,undefined);
  }
});

test('archived comparison matches independent counts from the real GCAT extract', async()=>{
  const call=fixture.calls[0];
  const data=await calculate(call.payload.split('\n'),call.headers['last-modified']);
  assert.equal(data.chart.current_total,290);
  assert.equal(data.chart.previous_total,305);
  assert.equal(data.stamp,'10 Dec 2026');
});

test('new space listings fit the 35-character catalogue description field',()=>{
  for (const slug of ['the-space-race','asteroid-census','nearby-exoplanet-atlas','satellites-in-orbit']){
    const yaml=fs.readFileSync('recipes/'+slug+'/src/settings.yml','utf8');
    const description=yaml.match(/^description: (.+)$/m)?.[1];
    assert.ok(description && Array.from(description).length<=35,slug);
  }
});
