async function observe(c) {
  const local=new Intl.DateTimeFormat('en-CA',{timeZone:c.zone,year:'numeric',month:'2-digit',day:'2-digit'}).format(c.now);
  const stamp=local.slice(5).replace('-','/'), r=await readJSON('https://en.wikipedia.org/api/rest_v1/feed/onthisday/selected/'+stamp);
  const items=r.selected.filter(e=>e.pages?.length).sort((a,b)=>a.year-b.year);
  const sample=[items[0],items[Math.floor(items.length/2)],items.at(-1)].filter((x,i,a)=>x&&a.indexOf(x)===i);
  const selected=sample[Math.floor(c.now.getUTCHours()/8)%sample.length];
  return board(String(selected.year),selected.text.replace(/ \(pictured\)/gi,''),sample.map(e=>[String(e.year),e.pages[0].titles.normalized]),c.date(c.now));
}
