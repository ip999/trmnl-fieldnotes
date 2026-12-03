async function observe(c) {
  const start=c.now.toISOString().slice(0,16)+'Z', r=await readJSON('https://api.carbonintensity.org.uk/intensity/'+start+'/fw24h');
  const list=r.data.filter(x=>Date.parse(x.from)>=+c.now && Number.isFinite(x.intensity.forecast));
  const windows=list.slice(1).flatMap((b,i)=>list[i].to===b.from?[{start:list[i].from,end:b.to,mean:(list[i].intensity.forecast+b.intensity.forecast)/2}]:[]);
  const best=windows.reduce((a,b)=>a.mean<=b.mean?a:b);
  return board(c.time(best.start),'Lowest forecast one-hour average',[['Window ends',c.date(best.end)+' · '+c.time(best.end)],['Grid intensity',Math.round(best.mean)+' gCO₂/kWh'],['Next available hour',Math.round(windows[0].mean)+' gCO₂/kWh']],c.date(best.start)+' · Great Britain');
}
