// Each generated transform includes this runtime and exactly one recipe.
async function readJSON(url) {
  const response = await fetch(url, {headers: {'User-Agent': 'TRMNL-Fieldnotes/1.0 (https://github.com/ip999)'}, signal: AbortSignal.timeout(10000)});
  if (!response.ok) throw Error('Source unavailable');
  return response.json();
}
function number(value) {
  if (value === null || value === undefined || value === '' || !Number.isFinite(Number(value))) throw Error('Incomplete reading');
  return Number(value);
}
const day = 86400000;
function iso(date) { return new Date(date).toISOString().slice(0,10); }
function board(value, caption, rows, stamp) {
  return {value: String(value), caption, rows: rows.map(([label, detail]) => ({label, detail: String(detail)})), stamp};
}
async function run(input) {
  const settings = input?.trmnl?.plugin_settings?.custom_fields_values || {};
  try {
    const now = new Date();
    const zone = input?.trmnl?.user?.time_zone_iana || 'UTC';
    const time = (d) => new Intl.DateTimeFormat('en-GB', {timeZone:zone, hour:'2-digit', minute:'2-digit',hourCycle:'h23'}).format(new Date(d));
    const date = (d) => new Intl.DateTimeFormat('en-GB', {timeZone:zone,day:'numeric',month:'short'}).format(new Date(d));
    const lat = number(settings.latitude ?? 51.5), lon = number(settings.longitude ?? -0.12);
    if (Math.abs(lat)>90 || Math.abs(lon)>180) throw Error('Invalid location');
    const nextState={};
    const result=await observe({nextState, settings, now, time, date, zone, lat, lon, state:input?.trmnl?.state || {}});
    if(Object.keys(nextState).length)result.trmnl_state=nextState;
    return result;
  } catch {
    return board('No reading', 'Check the recipe settings or try the next refresh.', [], 'Source unavailable');
  }
}

async function observe(c) {
  const lang=c.settings.edition||'en';
  if(!['en','de','fr','es'].includes(lang))throw Error();
  // The latest complete UTC day can take another day to be published.
  for(const back of [1,2,3]){
    const d=iso(+c.now-back*day);
    let r;try{r=await readJSON('https://wikimedia.org/api/rest_v1/metrics/pageviews/top/'+lang+'.wikipedia/all-access/'+d.replaceAll('-','/'));}catch{continue;}
    const namespaces=/^(special|spezial|spécial|especial|wikipedia|wikipédia|portal|portail|category|kategorie|catégorie|categoría|file|datei|fichier|archivo|user|benutzer|utilisateur|usuario|help|hilfe|aide|ayuda|template|vorlage|modèle|plantilla|talk|discussion|diskussion|discusión):/i;
    const pages=r.items?.[0]?.articles?.filter(p=>typeof p.article==='string' && !namespaces.test(p.article) && !['Main_Page','Wikipedia','Hauptseite','Accueil','Portada'].includes(p.article));
    if(!pages?.length)continue;
    const first=pages[0], title=p=>p.article.replaceAll('_',' ');
    return board(title(first),number(first.views).toLocaleString('en-GB')+' page views',pages.slice(1,4).map(p=>[title(p),new Intl.NumberFormat('en',{notation:'compact'}).format(p.views)]),d+' · '+lang.toUpperCase());
  }
  throw Error();
}
