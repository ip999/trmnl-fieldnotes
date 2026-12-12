async function observe(c) {
  const hours = await forecast(c, 6).catch(() => null);
  if (!hours) return board('Forecast unavailable', 'MET Norway has not supplied six consecutive hourly forecasts for this location.', [], 'Next refresh will retry');
  const rain = hours.reduce((sum, hour) => sum + hour.rain, 0);
  const cold = Math.min(...hours.map(hour => hour.temp));
  const drying = hours.every(hour => hour.rain === 0 && hour.humidity < 75 && hour.wind >= 1 && altitude(hour.at, c.lat, c.lon) > 0);
  const run = hours.find(hour => hour.temp >= 5 && hour.temp <= 20 && hour.rain < 0.2 && hour.wind < 7);
  const answers = {
    umbrella: [rain >= 0.2 ? 'Take an umbrella' : 'Umbrella optional', rain.toFixed(1) + ' mm of rain forecast'],
    laundry: [drying ? 'Hang it outside' : 'Dry laundry indoors', drying ? 'Six dry daylight hours with a breeze' : 'No six-hour stretch of dry, breezy daylight'],
    layers: [cold < 8 ? 'Warm coat' : cold < 16 ? 'Light layer' : 'Short sleeves', 'Forecast low of ' + Math.round(cold) + '°C'],
    jog: [run ? (Date.parse(run.at) <= +c.now ? 'Jog this hour' : 'Jog at ' + c.time(run.at)) : 'No mild, dry hour',
      run ? Math.round(run.temp) + '°C, ' + run.rain.toFixed(1) + ' mm rain and ' + run.wind.toFixed(1) + ' m/s wind' : 'No hour meets the temperature, rain and wind limits']
  };
  const labels = {umbrella: 'Umbrella', laundry: 'Laundry', layers: 'Layers', jog: 'Jogging'};
  const choice = String(c.settings.focus || '').toLowerCase();
  const focus = Object.hasOwn(answers, choice) ? choice : 'umbrella';
  const rows = Object.entries(answers).filter(([key]) => key !== focus).map(([key, answer]) => [labels[key], answer[0]]);
  const end = Date.parse(hours.at(-1).at) + 3600000;
  return board(answers[focus][0], labels[focus] + ' · ' + answers[focus][1], rows, 'Through ' + c.date(end) + ' ' + c.time(end));
}
