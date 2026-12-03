async function observe(c) {
  const h=(await forecast(c)).slice(0,8);
  const dew=p=>{const a=Math.log(Math.max(1,p.humidity)/100)+17.625*p.temp/(243.04+p.temp);return 243.04*a/(17.625-a);};
  const peak=h.reduce((a,b)=>dew(a)>dew(b)?a:b), t=dew(peak);
  return board(t>=18?'High':t>=13?'Moderate':'Low','Humidity-driven frizz outlook', [['Peak dew point',t.toFixed(1)+'°C'],['Relative humidity',peak.humidity+'%'],['Peak hour',c.time(peak.at)]],'Next 8 hours');
}
