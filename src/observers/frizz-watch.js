async function observe(c) {
  const hours = await forecast(c, 24).catch(() => null);
  if (!hours) return board('Forecast unavailable', 'MET Norway has not supplied 24 consecutive hourly forecasts for this location.', [], 'Next refresh will retry');
  const shift = {sensitive:-3, standard:0, tolerant:3}[(c.settings.sensitivity||'standard').toLowerCase()] || 0;
  function dewPoint(hour) {
    const vapor = Math.log(Math.max(1,hour.humidity)/100) + 17.625*hour.temp/(243.04+hour.temp);
    return 243.04*vapor/(17.625-vapor);
  }
  function band(t) { return t>=18+shift?'High':t>=13+shift?'Moderate':'Low'; }
  const periods = [0,8,16].map(index => {
    const block = hours.slice(index,index+8);
    const peak = Math.max(...block.map(dewPoint));
    const start = block[0].at, end = Date.parse(block[7].at) + 3600000;
    const dates = c.date(start) === c.date(end) ? '' : c.date(end) + ' ';
    return [c.date(start)+' '+c.time(start)+'–'+dates+c.time(end),band(peak)+' · '+peak.toFixed(1)+'°C'];
  });
  const now = dewPoint(hours[0]);
  return board(band(now)+' frizz risk','Dew point '+now.toFixed(1)+'°C at '+c.time(hours[0].at),periods,'Peak per 8-hour block · '+c.zone);
}
