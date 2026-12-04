async function observe(c) {
  const id=c.settings.measure||'E7050-rainfall-tipping_bucket_raingauge-t-15_min-mm';
  if(!/^[\w.-]+-rainfall-[\w.-]+-15_min-mm$/.test(id))throw Error();
  const r=await readJSON('https://environment.data.gov.uk/flood-monitoring/id/measures/'+encodeURIComponent(id)+'/readings?_sorted&_limit=96');
  const records=r.items.filter(p=>Date.parse(p.dateTime)>+c.now-day && Date.parse(p.dateTime)<=+c.now);
  if(!records.length)throw Error();
  const sum=records.reduce((s,p)=>s+number(p.value),0), peak=records.reduce((a,b)=>number(a.value)>=number(b.value)?a:b);
  return board(sum.toFixed(1)+' mm',(records.length<96?'Partial 24-hour total':'Complete 24-hour total'),[['Coverage',records.length+' / 96 intervals'],['Wet intervals',records.filter(p=>p.value>0).length],['Peak quarter hour',peak.value+' mm']],(c.settings.station_label||id.split('-')[0])+' · '+c.date(c.now));
}
