async function observe(c) {
  const region=(c.settings.region||'GB-ENG').toUpperCase(), key=c.settings.api_key;
  if(!key)return board('Add eBird key','Enter your personal API key in recipe settings.',[],'Setup required');
  if(!/^[A-Z]{2}(-[A-Z0-9]{1,4}){0,2}$/.test(region))throw Error();
  const resp=await fetch('https://api.ebird.org/v2/data/obs/'+region+'/recent/notable?back=7&detail=simple&maxResults=100',{headers:{'X-eBirdApiToken':key},signal:AbortSignal.timeout(10000)});
  if(!resp.ok)throw Error();
  const data=await resp.json();
  const birds=[...new Map(data.slice().reverse().map(p=>[p.speciesCode,p])).values()].sort((a,b)=>b.obsDt.localeCompare(a.obsDt));
  if(!birds.length)return board('No reports','No notable sightings reported this week.',[],region);
  return board(birds[0].comName,'Latest notable report · '+birds[0].obsDt,birds.slice(1,4).map(p=>[p.comName,p.obsDt.slice(5,10)]),region+' · past week');
}
