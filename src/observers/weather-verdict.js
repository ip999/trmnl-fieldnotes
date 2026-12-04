async function observe(c) {
  const hours=await forecast(c,6);
  const rain=hours.reduce((n,h)=>n+h.rain,0), cold=Math.min(...hours.map(h=>h.temp));
  const dry=hours.every(h=>h.rain===0 && h.humidity<75 && h.wind>=1 && altitude(h.at,c.lat,c.lon)>0);
  const run=hours.find(h=>h.temp>=5 && h.temp<=20 && h.rain<0.2 && h.wind<7);
  const answers={'umbrella':[rain>=0.2?'Pack one':'Leave it',rain.toFixed(1)+' mm forecast'],
    'laundry':[dry?'Hang it out':'Use the rack','Six-hour drying window'],
    'layers':[cold<8?'Warm coat':cold<16?'Light layer':'Short sleeves',cold.toFixed(0)+'°C low'],
    'jog':[run?(Date.parse(run.at)<=+c.now?'Now':c.time(run.at)):'Wait','Dry, mild running hour']};
  const focus=Object.hasOwn(answers,c.settings.focus)?c.settings.focus:'umbrella';
  const [verdict,reason]=answers[focus];
  const labels={umbrella:"Umbrella",laundry:"Drying laundry",layers:"Layers",jog:"Jogging"};
  return board(verdict,labels[focus]+" · "+reason,Object.entries(answers).filter(([k])=>k!==focus).map(([k,v])=>[k,v[0]]),'Through '+c.time(Date.parse(hours[5].at)+3600000));
}
