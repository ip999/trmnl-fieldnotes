async function observe(c) {
  const period=29.530588853, age=(((c.now-Date.UTC(2000,0,6,18,14))/day)%period+period)%period;
  const phase=['New moon','Waxing crescent','First quarter','Waxing gibbous','Full moon','Waning gibbous','Last quarter','Waning crescent'][Math.round(age/period*8)%8];
  const full=(period*1.5-age)%period;
  return board(Math.round(50*(1-Math.cos(2*Math.PI*age/period)))+'%','Approximate illuminated lunar disc',[['Phase',phase],['Lunar age',age.toFixed(1)+' days'],['Next full moon','~'+c.date(+c.now+full*day)]],c.date(c.now));
}
