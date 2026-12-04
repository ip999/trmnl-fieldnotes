async function observe(c) {
  const start=c.now.toISOString().slice(0,16)+'Z', r=await readJSON('https://api.carbonintensity.org.uk/intensity/'+start+'/fw24h');
  const list=r.data.filter(x=>Date.parse(x.from)>=+c.now && Date.parse(x.to)-Date.parse(x.from)===1800000 && Number.isFinite(x.intensity.forecast)).sort((a,b)=>Date.parse(a.from)-Date.parse(b.from));
  const windows=list.slice(1).flatMap((b,i)=>Date.parse(list[i].to)===Date.parse(b.from)?[{start:list[i].from,end:b.to,mean:(list[i].intensity.forecast+b.intensity.forecast)/2}]:[]);
  const best=windows.reduce((a,b)=>a.mean<=b.mean?a:b);
  const baseline=windows[0].mean;
  const saving=baseline>0?Math.round(100*(baseline-best.mean)/baseline):0;
  const caption=saving>0?saving+'% lower forecast intensity than the next full hour':'The next full hour is at or near the minimum';
  return board(c.time(best.start),caption,[['Window ends',c.date(best.end)+' · '+c.time(best.end)],['Grid intensity',Math.round(best.mean)+' gCO₂/kWh'],['Next available hour',Math.round(windows[0].mean)+' gCO₂/kWh']],c.date(best.start)+' · '+c.zone);
}
