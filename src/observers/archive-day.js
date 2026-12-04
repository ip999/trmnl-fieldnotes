async function observe(c) {
  const local=new Intl.DateTimeFormat('en-CA',{timeZone:c.zone,year:'numeric',month:'2-digit',day:'2-digit'}).format(c.now);
  const stamp=local.slice(5).replace('-','/'), r=await readJSON('https://en.wikipedia.org/api/rest_v1/feed/onthisday/selected/'+stamp);
  const items=r.selected.filter(e=>e.pages?.length).sort((a,b)=>a.year-b.year);
  const sample=[items[0],items[Math.floor(items.length/2)],items.at(-1)].filter((x,i,a)=>x&&a.indexOf(x)===i);
  const selected=sample[Math.floor(c.now.getUTCHours()/8)%sample.length];
  const clean=e=>e.text.replace(/ \(pictured\)/gi,'').trim();
  const link=e=>'https://en.wikipedia.org/wiki/'+encodeURIComponent(e.pages[0].titles.normalized.replaceAll(' ','_'));
  const others=sample.filter(e=>e!==selected);
  const result=board(String(selected.year),clean(selected),others.map(e=>{
    const words=clean(e).split(/\s+/);return [String(e.year),words.slice(0,28).join(' ')+(words.length>28?'…':'')];
  }),c.date(c.now));
  result.rows.forEach((row,i)=>{row.url=link(others[i]);});
  result.article_url=link(selected);
  return result;
}
