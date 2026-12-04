async function observe(c) {
  const id=c.settings.measure||'3400TH-level-stage-i-15_min-mASD';
  if(!/^[\w.-]+-level-[\w.-]+$/.test(id))throw Error();
  const r=await readJSON('https://environment.data.gov.uk/flood-monitoring/id/measures/'+encodeURIComponent(id)+'/readings?_sorted&_limit=5');
  const rows=r.items.sort((a,b)=>Date.parse(b.dateTime)-Date.parse(a.dateTime)), a=rows[0], b=rows.at(-1);
  const diff=number(a.value)-number(b.value), unit=id.split('-').at(-1);
  const station=c.settings.station_label || (id.startsWith('3400TH-')?'Kingston, Thames':id.split('-')[0]);
  const minutes=Math.round((Date.parse(a.dateTime)-Date.parse(b.dateTime))/60000);
  const stamp=(c.now-Date.parse(a.dateTime)>3*3600000?'Stale · ':'')+station+' · '+c.date(a.dateTime)+' '+c.time(a.dateTime);
  return board(number(a.value).toFixed(2)+' '+unit,rows.length<2?'Latest gauge reading':Math.abs(diff)<0.005?'Little change over '+minutes+' min':(diff>0?'Up ':'Down ')+Math.abs(diff).toFixed(3)+' '+unit+' over '+minutes+' min',rows.slice(1,4).map(p=>[c.time(p.dateTime),number(p.value).toFixed(2)+' '+unit]),stamp);
}
