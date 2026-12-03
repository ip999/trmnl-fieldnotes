async function observe(c) {
  const r=await readJSON('https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/4.5_day.geojson');
  const events=r.features.map(p=>p.properties).sort((a,b)=>b.mag-a.mag);
  if(!events.length)return board('Quiet day','No M4.5+ earthquakes in the feed.',[],c.date(r.metadata.generated));
  const a=events[0];
  return board('M '+number(a.mag).toFixed(1),a.place,[['Events ≥ M4.5',events.length],['Strongest at',c.date(a.time)+' · '+c.time(a.time)],['M5 or larger',events.filter(p=>p.mag>=5).length]],'Past 24 hours · '+c.zone);
}
