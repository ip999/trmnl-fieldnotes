async function observe(c) {
  const root='https://api.carbonintensity.org.uk/generation';
  const latest=(await readJSON(root)).data;
  const groups={Renewables:['wind','solar','hydro','biomass'],Fossil:['gas','coal'],Nuclear:['nuclear'],Imports:['imports']};
  function shares(mix) {
    if(!Array.isArray(mix)||!mix.length)throw Error('Missing mix');
    const result={Renewables:0,Fossil:0,Nuclear:0,Imports:0,Other:0};
    for(const fuel of mix){
      const name=Object.keys(groups).find(k=>groups[k].includes(fuel.fuel))||'Other';
      result[name]+=number(fuel.perc);
    }
    return result;
  }
  const current=shares(latest.generationmix);
  const from=Date.parse(latest.from),fmt=t=>new Date(t).toISOString().slice(0,16)+'Z';
  let comparison='Prior-week comparison unavailable';
  try {
    const history=(await readJSON(root+'/'+fmt(from-7*day)+'/'+fmt(from))).data;
    const days=new Map();
    for(const record of history){
      const t=Date.parse(record.from);
      if(t>=from-7*day&&t<from&&(from-t)%day===0)days.set(t,shares(record.generationmix).Renewables);
    }
    if(days.size===7){
      const mean=[...days.values()].reduce((a,b)=>a+b)/days.size;
      const delta=current.Renewables-mean;
      comparison=Math.abs(delta)<0.05?'Matches prior week at this UTC time':Math.abs(delta).toFixed(1)+' percentage points '+(delta>0?'above':'below')+' prior week at this UTC time';
    }
  } catch { /* Current composition is usable during a history outage. */ }
  const composition=Object.entries(current).map(([name,value],i)=>({name,value:Number(value.toFixed(1)),shade:['#111','#777','#aaa','#ddd','#fff'][i]}));
  const result=board(current.Renewables.toFixed(1)+'%','GB renewables · imports counted separately',[
    ['Comparison',comparison],['Fossil / nuclear',current.Fossil.toFixed(1)+'% / '+current.Nuclear.toFixed(1)+'%'],
    ['Imports / other',current.Imports.toFixed(1)+'% / '+current.Other.toFixed(1)+'%']
  ],c.date(latest.from)+' · '+c.time(latest.from)+' · '+c.zone);
  return {...result,composition};
}
