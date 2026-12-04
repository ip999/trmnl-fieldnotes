async function observe(c) {
  const key=c.settings.api_key;
  if(c.settings.access==='commercial' && !key)return board('Add customer key','Enter an Open-Meteo key with Air Quality access. No request has been made.',[],'Commercial access');
  const host=key?'customer-air-quality-api':'air-quality-api';
  const types=['pm2_5','pm10','nitrogen_dioxide','ozone','sulphur_dioxide'];
  const fields=['european_aqi',...types.map(k=>'european_aqi_'+k),'grass_pollen','birch_pollen','alder_pollen'];
  const r=await readJSON('https://'+host+'.open-meteo.com/v1/air-quality?forecast_hours=1&latitude='+c.lat+'&longitude='+c.lon+'&hourly='+fields.join(',')+(key?'&apikey='+encodeURIComponent(key):''));
  const h=r.hourly,a=number(h.european_aqi[0]),bands=['Good','Fair','Moderate','Poor','Very poor','Extremely poor'];
  const labels={pm2_5:'PM2.5',pm10:'PM10',nitrogen_dioxide:'NO₂',ozone:'Ozone',sulphur_dioxide:'SO₂'};
  const present=types.filter(k=>Number.isFinite(h['european_aqi_'+k]?.[0]));
  const leaders=present.filter(k=>h['european_aqi_'+k][0]===Math.max(...present.map(t=>h['european_aqi_'+t][0])));
  const cause=leaders.length?' · highest available: '+leaders.map(k=>labels[k]).join(' / '):' · contributor unavailable';
  return board(bands[Math.min(5,Math.max(0,Math.ceil(a/20)-1))],'European AQI '+a+cause,['grass','birch','alder'].map(k=>[k+' pollen',h[k+'_pollen']?.[0]==null?'No coverage':h[k+'_pollen'][0]+' grains/m³']),c.lat+'°, '+c.lon+'° · '+c.time(h.time[0]+'Z'));
}
