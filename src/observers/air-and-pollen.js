async function observe(c) {
  const key=c.settings.api_key, host=key?'customer-air-quality-api':'air-quality-api';
  const r=await readJSON('https://'+host+'.open-meteo.com/v1/air-quality?forecast_hours=1&latitude='+c.lat+'&longitude='+c.lon+'&hourly=european_aqi,grass_pollen,birch_pollen,alder_pollen'+(key?'&apikey='+encodeURIComponent(key):''));
  const h=r.hourly, a=number(h.european_aqi[0]), bands=['Good','Fair','Moderate','Poor','Very poor','Extremely poor'];
  return board(bands[Math.min(5,Math.max(0,Math.ceil(a/20)-1))],'European AQI · '+a,['grass','birch','alder'].map(k=>[k+' pollen',h[k+'_pollen']?.[0]==null?'No coverage':h[k+'_pollen'][0]+' grains/m³']),c.date(h.time[0]+'Z')+' · '+c.time(h.time[0]+'Z'));
}
