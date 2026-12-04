async function observe(c) {
  const data=await readJSON('https://services.swpc.noaa.gov/json/goes/primary/xrays-6-hour.json');
  const valid=data.filter(p=>p.energy==='0.1-0.8nm' && Number.isFinite(p.flux) && p.flux>0 && Number.isFinite(Date.parse(p.time_tag))).sort((a,b)=>a.time_tag.localeCompare(b.time_tag));
  const last=valid.at(-1), end=Date.parse(last.time_tag), start=end-6*3600000;
  const series=valid.filter(p=>Date.parse(p.time_tag)>start);
  const peak=series.reduce((a,b)=>a.flux>=b.flux?a:b);
  const label=v=>{const i=Math.max(0,Math.min(4,Math.floor(Math.log10(v))+8));return 'ABCMX'[i]+(v/10**(i-8)).toFixed(1);};
  const bins=Array(24).fill(null);
  for(const p of series){
    const i=Math.ceil((Date.parse(p.time_tag)-start)/900000)-1;
    bins[i]=Math.max(bins[i]||0,p.flux);
  }
  const bars=bins.map(v=>v===null?0:Math.max(5,Math.min(100,20*(Math.log10(v)+8)+5)));
  return {...board(label(last.flux),'A → B → C → M → X · each step is 10× flux',[
    ['Peak over six hours',label(peak.flux)],['Peak time',c.time(peak.time_tag)],['Instrument','GOES '+last.satellite+' · 0.1–0.8 nm']
  ],(c.now-end>3600000?'Stale · ':'Observed · ')+c.date(last.time_tag)+' · '+c.time(last.time_tag)+' · '+c.zone),bars};
}
