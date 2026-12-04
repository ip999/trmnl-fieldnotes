async function observe(c) {
  const hours=await forecast(c,24);
  const dark=hours.filter(h=>altitude(h.at,c.lat,c.lon)<-12);
  const best=dark.sort((a,b)=>a.cloud-b.cloud)[0];
  return best?board(Date.parse(best.at)<=+c.now?'Now':c.time(best.at),c.date(best.at)+' · '+Math.round(best.cloud)+'% cloud'+(best.cloud>=75?' even at the clearest hour':' after dark'),dark.slice(0,3).map(h=>[c.date(h.at)+' · '+c.time(h.at),h.cloud.toFixed(0)+'% cloud']),'Next 24 hours'):
    board('Bright skies','No forecast hour with the Sun below −12°.',[],'Next 24 hours');
}
