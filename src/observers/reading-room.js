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
