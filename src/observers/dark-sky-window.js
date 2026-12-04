async function observe(c) {
  const hours = await forecast(c,24);
  const limit = number(c.settings.cloud_limit ?? 35);
  const windows = [];
  let current;
  for (const hour of hours) {
    const start = Math.max(+c.now,Date.parse(hour.at)), end = Date.parse(hour.at)+3600000;
    if (hour.cloud>limit || altitude(start,c.lat,c.lon)>-12 || altitude(end,c.lat,c.lon)>-12) {
      current = null;
      continue;
    }
    if (!current) { current={start,end,cloud:hour.cloud}; windows.push(current); }
    current.end=end;
    current.cloud=Math.max(current.cloud,hour.cloud);
  }
  const best=windows.filter(w=>w.end-w.start>=7200000).sort((a,b)=>(b.end-b.start)-(a.end-a.start)||a.cloud-b.cloud)[0];
  if (!best) return board('No 2-hour window','No sustained dark period within the '+limit+'% cloud limit.',[],'Next 24 hours');
  const mid=new Date((best.start+best.end)/2);
  const moon=SunCalc.getMoonPosition(mid,c.lat,c.lon).altitude*180/Math.PI;
  const duration=Math.floor((best.end-best.start)/60000);
  return board(best.start===+c.now?'Now':c.time(best.start),c.date(best.start)+' · '+Math.floor(duration/60)+'h '+duration%60+'m until '+c.time(best.end),[
    ['Cloud ceiling in window',Math.round(best.cloud)+'%'],['Moon at midpoint',moon>=0?Math.round(moon)+'° above horizon':'Below horizon'],
    ['Illuminated disc',Math.round(SunCalc.getMoonIllumination(mid).fraction*100)+'%']
  ],c.zone);
}
