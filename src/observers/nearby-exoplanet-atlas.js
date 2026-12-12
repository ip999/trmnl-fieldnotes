// ICRS to Galactic Cartesian rotation, Gaia DR4 documentation, section 4.1.10, equation 4.84.
function position(ra, dec, parsecs) {
  const rad = Math.PI / 180;
  const d = parsecs * 3.261563777;
  const x = d * Math.cos(dec * rad) * Math.cos(ra * rad);
  const y = d * Math.cos(dec * rad) * Math.sin(ra * rad);
  const z = d * Math.sin(dec * rad);
  return {
    x: -0.0548755604*x - 0.8734370902*y - 0.4838350155*z,
    y:  0.4941094279*x - 0.4448296300*y + 0.7469822445*z,
    z: -0.8676661490*x - 0.1980763734*y + 0.4559837762*z,
    distance: d
  };
}
function atlas(now, zone, catalog) {
  const date = Object.fromEntries(new Intl.DateTimeFormat('en', {
    timeZone:zone, year:'numeric', month:'numeric', day:'numeric'
  }).formatToParts(now).map(p => [p.type,p.value]));
  const day = (Date.UTC(date.year, date.month - 1, date.day) - Date.UTC(2026,11,12)) / 86400000;
  const index = (day % catalog.length + catalog.length) % catalog.length;
  const [name, host, ra, dec, pc, period, radius, year, method] = catalog[index];
  const point = position(ra,dec,pc);
  const rounded = n => Number(n.toPrecision(3)).toLocaleString('en-US',{maximumFractionDigits:5});
  const years = period / 365.25;
  const duration = years >= 2 ? rounded(years) + ' Earth years' :
    period < 1 ? rounded(period * 24) + ' hours' : rounded(period) + ' Earth days';
  // A square atlas: one viewBox unit per light-year. Each host has one map dot.
  const stars = new Set();
  const marks = [];
  for (const [,system,r,d,distance] of catalog) {
    if (stars.has(system) || system === host) continue;
    stars.add(system);
    const p = position(r,d,distance);
    marks.push('M'+(120+p.x).toFixed(1)+','+(116-p.y).toFixed(1)+'h0.1');
  }
  return {
    value:name, caption:'A year here lasts '+duration+'.',
    stamp:new Intl.DateTimeFormat('en-GB',{timeZone:zone,day:'numeric',month:'short'}).format(now),
    article_url:'https://exoplanetarchive.ipac.caltech.edu/overview/'+encodeURIComponent(name),
    rows:[{host, distance:rounded(point.distance)+' light-years away',
      height:rounded(Math.abs(point.z))+' ly '+(point.z < 0 ? 'below' : 'above')+' the Sun',
      radius:radius ? rounded(radius)+'× Earth’s radius' : '', discovery:method+' · '+year,
      x:(120+point.x).toFixed(2), y:(116-point.y).toFixed(2), marks:marks.join('')}]
  };
}
