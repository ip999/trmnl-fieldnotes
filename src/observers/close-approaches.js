async function observe(c) {
  const r=await readJSON('https://ssd-api.jpl.nasa.gov/cad.api?date-min=now&date-max=%2B7&dist-max=0.05&sort=dist');
  if(Number(r.count)===0) return board('Clear list','No catalogued approaches within 0.05 au.',[],'Next 7 days');
  const get=(p,k)=>p[r.fields.indexOf(k)], rows=r.data.slice(0,3), closest=rows[0];
  return board((number(get(closest,'dist'))*389.17).toFixed(1)+' LD','Earth–Moon distances · '+get(closest,'des'),rows.map(p=>[get(p,'des'),(number(get(p,'dist'))*389.17).toFixed(1)+' LD · '+get(p,'cd').slice(5,17)]),'Next 7 days · TDB');
}
