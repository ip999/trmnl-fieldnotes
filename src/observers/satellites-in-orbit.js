function parseBoxscore(html, today) {
  const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const reported = html.match(/Current as of\s+(\d{4})\s+([A-Za-z]+)\s+(\d{1,2})/i);
  if (!reported) return null;
  const year=Number(reported[1]), month=months.indexOf(reported[2]), dayOfMonth=Number(reported[3]);
  if (month<0 || dayOfMonth<1 || dayOfMonth>31) return null;
  const time=new Date(Date.UTC(year,month,dayOfMonth));
  if (time.getUTCMonth()!==month) return null;
  const date=time.toISOString().slice(0,10);
  if (date>today) return null;
  const plain = line => line.replace(/<[^>]+>/g,'').trim();
  const records = Array.from(html.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi), m => m[1]);
  const cells = (line,tag) => Array.from(line.matchAll(new RegExp('<'+tag+'\\b[^>]*>([\\s\\S]*?)<\\/'+tag+'>','gi')),m=>plain(m[1]));
  const totals = records.findIndex(row => cells(row,'td')[0]==='All');
  if (totals<2) return null;
  // Read the source column definitions before trusting the positions in its totals row.
  const header=records.slice(0,totals).findLastIndex(row=>cells(row,'th').join('|')==='Source|Payloads|Debris|All');
  if (header<0 || cells(records[header+1],'th').join('|')!=='On Orbit|Decayed|Total|Active|On Orbit|Decayed|Total|On Orbit|Decayed|Total') return null;
  const columns=cells(records[totals],'td').slice(1);
  if (columns.length!==10 || !columns.every(cell=>/^(?:0|[1-9]\d*|[1-9]\d{0,2}(?:,\d{3})+)$/.test(cell))) return null;
  const [payloads,oldPayloads,allPayloads,active,debris,oldDebris,allDebris,total,oldTotal,grandTotal]=columns.map(n=>Number(n.replaceAll(',','')));
  if (!total || active>payloads || payloads+debris!==total || oldPayloads+oldDebris!==oldTotal ||
      payloads+oldPayloads!==allPayloads || debris+oldDebris!==allDebris || total+oldTotal!==grandTotal) return null;
  return {date,active,payloads,debris,total};
}
async function observe(c) {
  const today=c.now.toISOString().slice(0,10);
  const prior=c.state?.boxscore;
  let record=prior?.record || null;
  let available=prior?.available===true;
  if (prior?.attempted!==today) {
    let reading;
    try {
      const res=await fetch('https://celestrak.org/satcat/boxscore.php',{
        headers:{'User-Agent':'TRMNL-Fieldnotes/1.0 (https://github.com/ip999/trmnl-fieldnotes)'},
        signal:AbortSignal.timeout(4000)
      });
      if (res.ok) reading=parseBoxscore(await res.text(),today);
    } catch { /* Keep the last verified source date when the daily request fails. */ }
    available=!!reading && (!record || reading.date>=record.date);
    if (available) record=reading;
  }
  c.nextState.boxscore={attempted:today,available,record};
  if (!record) return board('Count unavailable','CelesTrak’s daily totals could not be verified.',[],'Next daily refresh');
  const format=n=>n.toLocaleString('en-US');
  const stamp=new Intl.DateTimeFormat('en-GB',{timeZone:'UTC',day:'numeric',month:'short',year:'numeric'}).format(new Date(record.date+'T00:00:00Z'));
  const categories=[['Active satellites',record.active],['Other payloads',record.payloads-record.active],['Debris',record.debris]];
  let cumulative=0;
  const rows=categories.map(([label,n])=>{
    const start=cumulative;
    cumulative+=n;
    return {label,detail:format(n),start:(start/record.total*100).toFixed(3),width:(n/record.total*100).toFixed(3)};
  });
  return {value:format(record.active),caption:'active satellites among '+format(record.total)+' catalogued objects in orbit.',
    rows,stamp:(available?'':'Last available · ')+stamp};
}
