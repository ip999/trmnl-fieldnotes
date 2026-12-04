async function observe(c) {
  const data=await readJSON('https://services.swpc.noaa.gov/json/goes/primary/xrays-6-hour.json');
  const series=data.filter(p=>p.energy==='0.1-0.8nm' && Number.isFinite(p.flux) && p.flux>0).sort((a,b)=>a.time_tag.localeCompare(b.time_tag));
  const last=series.at(-1), peak=series.reduce((a,b)=>a.flux>=b.flux?a:b);
  const label=v=>{const i=Math.max(0,Math.min(4,Math.floor(Math.log10(v))+8));return 'ABCMX'[i]+(v/10**(i-8)).toFixed(1);};
  return board(label(last.flux),'Soft X-ray flux · 0.1–0.8 nm',[['Six-hour peak',label(peak.flux)],['Peak time',c.time(peak.time_tag)],['Spacecraft','GOES '+last.satellite]],(c.now-Date.parse(last.time_tag)>3600000?'Stale reading · ':'Observed · ')+c.date(last.time_tag)+' · '+c.time(last.time_tag)+' · '+c.zone);
}
