async function observe(c) {
  const limit = Number(c.settings.cloud_limit === '' ? 35 : c.settings.cloud_limit ?? 35);
  if (!Number.isFinite(limit) || limit < 0 || limit > 100) return board('Check cloud limit', 'Enter a maximum cloud cover between 0 and 100%.', [], 'Cloud settings');
  const hours = await forecast(c,24).catch(() => null);
  if (!hours) return board('Forecast unavailable', 'MET Norway has not supplied 24 consecutive hourly forecasts for this location.', [], 'Next refresh will retry');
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
  const endDate = c.date(best.start) === c.date(best.end) ? '' : c.date(best.end) + ' ';
  return board(best.start===+c.now?'Window open now':c.time(best.start),c.date(best.start)+' '+c.time(best.start)+'–'+endDate+c.time(best.end)+' · '+Math.floor(duration/60)+'h '+duration%60+'m',[
    ['Peak cloud cover',Math.round(best.cloud)+'%'],['Moon at midpoint',moon>=0?Math.round(moon)+'° above horizon':'Below horizon'],
    ['Illuminated disc',Math.round(SunCalc.getMoonIllumination(mid).fraction*100)+'%']
  ],c.zone);
}
