async function observe(c) {
  const r=await readJSON('https://api.carbonintensity.org.uk/generation'), mix=r.data.generationmix;
  const renewable=mix.filter(f=>['wind','solar','hydro','biomass'].includes(f.fuel)).reduce((n,f)=>n+number(f.perc),0);
  if(!mix.length)throw Error();
  return board(renewable.toFixed(1)+'%','Reported GB renewable share · imports unclassified',mix.sort((a,b)=>b.perc-a.perc).slice(0,3).map(f=>[f.fuel,f.perc+'%']),c.date(r.data.from)+' · '+c.time(r.data.from)+' · '+c.zone);
}
