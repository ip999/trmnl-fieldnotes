async function observe(c) {
  const [kp, hours]=await Promise.all([readJSON('https://services.swpc.noaa.gov/products/noaa-planetary-k-index.json'),forecast(c)]);
  const k=kp.at(-1), raw=k.time_tag.replace(/Z$/,'')+'Z', index=number(k.Kp);
  if(c.now-Date.parse(raw)>6*3600000) return board('Awaiting Kp','The last planetary reading is over six hours old.',[['Last Kp',index]],c.date(raw)+' · '+c.time(raw));
  const h=hours[0], night=altitude(c.now,c.lat,c.lon)<-6;
  const verdict=!night?'Daylight':h.cloud>75?'Cloudy':index>=5?'Storm active':'Quiet field';
  return board(verdict,'Local sky and global magnetic activity',[['Planetary Kp',index.toFixed(1)+' / 9'],['Cloud cover',Math.round(h.cloud)+'%'],['Solar altitude',Math.round(altitude(c.now,c.lat,c.lon))+'°']],'Kp interval '+c.time(raw));
}
