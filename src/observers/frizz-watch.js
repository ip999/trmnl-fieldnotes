async function observe(c) {
  const hours = await forecast(c, 24);
  const shift = {sensitive:-3, standard:0, tolerant:3}[(c.settings.sensitivity||'standard').toLowerCase()] || 0;
  function dewPoint(hour) {
    const vapor = Math.log(Math.max(1,hour.humidity)/100) + 17.625*hour.temp/(243.04+hour.temp);
    return 243.04*vapor/(17.625-vapor);
  }
  function band(t) { return t>=18+shift?'High':t>=13+shift?'Moderate':'Low'; }
  const periods = [0,8,16].map(start => {
    const block = hours.slice(start,start+8);
    const peak = Math.max(...block.map(dewPoint));
    return [c.date(block[0].at)+' · '+c.time(block[0].at),band(peak)+' · '+peak.toFixed(1)+'°C'];
  });
  const now = dewPoint(hours[0]);
  return board(band(now),'Current estimate · '+now.toFixed(1)+'°C dew point',periods,'Peak per 8-hour block · '+c.zone);
}
