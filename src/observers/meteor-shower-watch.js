// Peak-date references (UTC), with right ascension and declination in degrees.
// IMO 2026 and 2027 calendars, Table 5 and individual shower notes. AMS confirms the December 2026 peak nights.
// A date without an IMO time uses noon as a search centre only.
const showers = [
  ['Geminids', '2026-12-14', 112, 33, '14:00'],
  ['Ursids', '2026-12-22', 217, 76, '22:00'],
  ['Quadrantids', '2027-01-04', 230, 49, '03:25'],
  ['April Lyrids', '2027-04-23', 271, 34],
  ['Eta Aquariids', '2027-05-06', 338, -1, '09:00'],
  ['Southern Delta Aquariids', '2027-07-31', 340, -16],
  ['Perseids', '2027-08-13', 48, 58, '09:00'],
  ['Draconids', '2027-10-09', 263, 56],
  ['Orionids', '2027-10-22', 95, 16],
  ['Leonids', '2027-11-18', 152, 22, '06:00'],
  ['Geminids', '2027-12-14', 112, 33, '20:00'],
  ['Ursids', '2027-12-23', 217, 76, '04:00']
];
const radians = Math.PI / 180;
const hour = 3600000;
function radiantAltitude(time, latitude, longitude, ra, dec) {
  const daysFromJ2000 = time / 86400000 - 10957.5;
  const angle = (280.46061837 + 360.98564736629 * daysFromJ2000 + longitude - ra) * radians;
  const sine = Math.sin(latitude * radians) * Math.sin(dec * radians)
    + Math.cos(latitude * radians) * Math.cos(dec * radians) * Math.cos(angle);
  return Math.asin(Math.max(-1, Math.min(1, sine))) / radians;
}
function observingHour(c, peak, ra, dec, span) {
  const step = hour / 2;
  const start = Math.ceil(Math.max(+c.now, peak - span) / step) * step;
  let best;
  for (let time = start; time + hour <= peak + span; time += step) {
    const samples = [time, time + step, time + hour].map(t => {
      const date = new Date(t);
      return {sun: SunCalc.getPosition(date,c.lat,c.lon).altitude / radians,
        radiant: radiantAltitude(t,c.lat,c.lon,ra,dec),
        moon: SunCalc.getMoonPosition(date,c.lat,c.lon).altitude / radians};
    });
    if (samples.some(p => p.sun > -18 || p.radiant < 10)) continue;
    const midpoint = time + step;
    const illuminated = SunCalc.getMoonIllumination(new Date(midpoint)).fraction;
    const average = samples.reduce((sum, p) => sum + Math.sin(p.radiant * radians)
      * (1 - illuminated * Math.max(0, Math.sin(p.moon * radians))), 0) / samples.length;
    const score = average - 0.20 * Math.abs(midpoint - peak) / span;
    if (!best || score > best.score) best = {score, time, radiant: samples[1].radiant, moon: samples[1].moon, illuminated};
  }
  return best;
}
async function observe(c) {
  for (const [name, date, ra, dec, utcTime] of showers) {
    const peak = Date.parse(date + 'T' + (utcTime || '12:00') + ':00Z');
    const span = (name === 'Quadrantids' ? 12 : 24) * hour;
    if (+c.now + hour > peak + span) continue;
    const label = new Intl.DateTimeFormat('en-GB', {day:'numeric',month:'short',timeZone:'UTC'}).format(peak);
    const best = observingHour(c, peak, ra, dec, span);
    if (!best) return board(name, 'No dark hour remains with the radiant high enough near this peak.', [
      ['Peak date (UTC)', label], ['Sky required', 'Sun below −18°'], ['Radiant required', 'At least 10° high']
    ], c.zone);
    const end = best.time + hour;
    const endDay = c.date(best.time) === c.date(end) ? '' : c.date(end) + ' ';
    return board(name, 'Try ' + c.date(best.time) + ', ' + c.time(best.time) + '–' + endDay + c.time(end), [
      ['Peak date (UTC)', label], ['Radiant at midpoint', Math.round(best.radiant) + '° above horizon'],
      ['Moon at midpoint', best.moon < 0 ? 'Below horizon' : Math.round(best.illuminated * 100) + '% lit · ' + Math.round(best.moon) + '° high']
    ], c.zone);
  }
  return board('Calendar complete', 'The last listed peak was the Ursids on 23 Dec 2027. Check the next IMO calendar for later showers.', [], '2026–27 edition');
}
