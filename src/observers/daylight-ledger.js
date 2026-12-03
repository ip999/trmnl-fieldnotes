async function observe(c) {
  const local=new Intl.DateTimeFormat('en-CA',{timeZone:c.zone,year:'numeric',month:'2-digit',day:'2-digit'}).format(c.now);
  const midnight=Date.parse(local+'T12:00:00Z');
  const get=async d=>{const r=await readJSON('https://api.sunrise-sunset.org/json?formatted=0&lat='+c.lat+'&lng='+c.lon+'&date='+iso(d));if(r.status!=='OK')throw Error();return r.results;};
  const [a,b]=await Promise.all([get(midnight),get(midnight-day)]), seconds=number(a.day_length), delta=seconds-number(b.day_length);
  const hm=s=>Math.floor(s/3600)+'h '+Math.floor(s%3600/60)+'m';
  const polar=seconds===0||seconds>=86400;
  return board(hm(seconds),'Daylight on '+c.date(midnight),[['Since yesterday',(delta>=0?'+':'−')+Math.floor(Math.abs(delta)/60)+'m '+Math.abs(delta)%60+'s'],['Sunrise',polar?'—':c.time(a.sunrise)],['Sunset',polar?'—':c.time(a.sunset)]],c.zone);
}
