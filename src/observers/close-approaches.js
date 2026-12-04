async function observe(c) {
  const r=await readJSON('https://ssd-api.jpl.nasa.gov/cad.api?date-min=now&date-max=%2B7&dist-max=0.05&sort=dist');
  if(Number(r.count)===0) return board('Clear list','No catalogued approaches within 0.05 au.',[],'Next 7 days');
  const get=(p,k)=>p[r.fields.indexOf(k)], rows=r.data.slice(0,3), closest=rows[0];
  const distance=number(get(closest,'dist')), lunar=distance*389.17;
  const scale=lunar<1?'Closer than the Moon on average':lunar.toFixed(1)+' times the mean lunar distance';
  const km=Math.round(distance*149597870.7).toLocaleString('en-GB');
  return board(km+' km',get(closest,'des')+' · '+scale,rows.map(p=>[get(p,'des'),(number(get(p,'dist'))*389.17).toFixed(1)+' LD · '+get(p,'cd').slice(5,17)]),'Next 7 days · TDB');
}
