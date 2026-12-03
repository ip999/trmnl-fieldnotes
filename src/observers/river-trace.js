async function observe(c) {
  const id=c.settings.measure||'3400TH-level-stage-i-15_min-mASD';
  if(!/^[\w.-]+-level-[\w.-]+$/.test(id))throw Error();
  const r=await readJSON('https://environment.data.gov.uk/flood-monitoring/id/measures/'+encodeURIComponent(id)+'/readings?_sorted&_limit=5');
  const rows=r.items.sort((a,b)=>Date.parse(b.dateTime)-Date.parse(a.dateTime)), a=rows[0], b=rows.at(-1);
  const diff=number(a.value)-number(b.value), unit=id.split('-').at(-1);
  return board(number(a.value).toFixed(2)+' '+unit,rows.length<2?'Latest gauge reading':Math.abs(diff)<0.005?'Little change':diff>0?'Rising over sampled interval':'Falling over sampled interval',rows.slice(1,4).map(p=>[c.time(p.dateTime),number(p.value).toFixed(2)+' '+unit]),c.date(a.dateTime)+' · '+c.time(a.dateTime));
}
