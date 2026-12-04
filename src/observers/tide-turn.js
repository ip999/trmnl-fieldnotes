async function observe(c) {
  const station=c.settings.station||'8518750';
  if(!/^\d{7}$/.test(station))throw Error();
  const fmt=d=>iso(d).replaceAll('-','');
  const r=await readJSON('https://api.tidesandcurrents.noaa.gov/api/prod/datagetter?product=predictions&interval=hilo&datum=MLLW&units=metric&time_zone=gmt&format=json&application=TRMNL_Fieldnotes&station='+station+'&begin_date='+fmt(c.now)+'&end_date='+fmt(+c.now+2*day));
  const turns=r.predictions.map(p=>({...p,at:p.t.replace(' ','T')+'Z'})).filter(p=>Date.parse(p.at)>=+c.now);
  const type=p=>p.type==='H'?'High':'Low', next=turns[0];
  return board(c.time(next.at),c.date(next.at)+' · '+type(next)+' tide · '+number(next.v).toFixed(2)+' m MLLW',turns.slice(1,4).map(p=>[type(p)+' · '+c.date(p.at),c.time(p.at)+' / '+number(p.v).toFixed(2)+' m']),(station==='8518750'?'The Battery, NY':'NOAA '+station)+' · '+c.zone);
}
