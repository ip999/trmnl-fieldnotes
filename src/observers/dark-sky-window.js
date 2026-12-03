async function observe(c) {
  const hours=(await forecast(c)).slice(0,24);
  if(hours.length<2) throw Error();
  const dark=hours.filter(h=>altitude(h.at,c.lat,c.lon)<-12);
  const best=dark.sort((a,b)=>a.cloud-b.cloud)[0];
  return best?board(c.time(best.at),'Least cloud during nautical darkness',dark.slice(0,3).map(h=>[c.date(h.at)+' · '+c.time(h.at),h.cloud.toFixed(0)+'% cloud']),'Next 24 hours'):
    board('Bright skies','No forecast hour with the Sun below −12°.',[],'Next 24 hours');
}
