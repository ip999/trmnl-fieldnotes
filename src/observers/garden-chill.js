async function observe(c) {
  const hours=await forecast(c,24), limit=number(c.settings.threshold??3);
  const chilly=hours.filter(h=>h.temp<=limit), low=hours.reduce((a,b)=>a.temp<=b.temp?a:b);
  return board(chilly.length?'Cover threshold reached':'Above threshold','Lowest forecast air temperature is '+low.temp+'°C',[['First cool hour',chilly.length?c.date(chilly[0].at)+' · '+c.time(chilly[0].at):'None'],['Hours at or below '+limit+'°C',chilly.length],['Minimum at',c.time(low.at)]],'Next 24 hours');
}
