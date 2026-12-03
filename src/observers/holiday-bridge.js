async function observe(c) {
  const r=await readJSON('https://www.gov.uk/bank-holidays.json'), region=c.settings.region||'england-and-wales';
  const today=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/London',year:'numeric',month:'2-digit',day:'2-digit'}).format(c.now);
  const events=r[region].events.filter(e=>e.date>=today).sort((a,b)=>a.date.localeCompare(b.date));
  if(!events.length)return board('Awaiting dates','Government calendar has no later entries.',[],region);
  const next=events[0], days=(Date.parse(next.date)-Date.parse(today))/day;
  const format=e=>new Intl.DateTimeFormat('en-GB',{weekday:'short',day:'numeric',month:'short',timeZone:'UTC'}).format(new Date(e.date));
  return board(days===0?'Today':days+(days===1?' day':' days'),next.title,events.slice(0,3).map(e=>[e.title,format(e)]),region.replaceAll('-',' '));
}
