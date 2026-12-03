async function observe(c) {
  const local=new Intl.DateTimeFormat('en-CA',{timeZone:c.zone,year:'numeric',month:'2-digit',day:'2-digit'}).format(c.now);
  const today=Math.floor(Date.parse(local+'T00:00:00Z')/day);
  const first=Math.min(today,Number.isInteger(c.state.first)?c.state.first:today);
  const elapsed=today-first;
  const review=LEARNING && elapsed%4===3;
  const lesson=LEARNING?elapsed-Math.floor(elapsed/4)-(review?3:0):elapsed;
  const n=((lesson+Number(c.settings.offset||0))%DECK.length+DECK.length)%DECK.length;
  const [topic,question,answer,source,link]=DECK[n];
  const hour=Number(new Intl.DateTimeFormat('en-GB',{timeZone:c.zone,hour:'2-digit',hourCycle:'h23'}).format(c.now));
  const hidden=LEARNING && c.settings.mode==='scheduled' && hour<Number(c.settings.reveal??16);
  const stage=hidden?'Recall':LEARNING?(review?'Review':'Study'):ACTION?'Daily action':'Daily fact';
  return {...board(question,hidden?'Recall the answer. The explanation appears after '+String(c.settings.reveal??16).padStart(2,'0')+':00 local time.':answer,[],stage+' · '+(n+1)+' / '+DECK.length),
    topic,source,link,trmnl_state:{first}};
}
