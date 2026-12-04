const FEED = {"kind": "anthropic", "url": "https://www.anthropic.com/news"};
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

function plain(text) {
  const named={amp:'&',quot:'"',apos:"'",lt:'<',gt:'>','nbsp':' '};
  return text.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g,'$1').replace(/<[^>]+>/g,' ').replace(/&(#x[\da-f]+|#\d+|\w+);/gi,(s,key)=>{
    if(key.startsWith('#')){const n=key[1]==='x'?parseInt(key.slice(2),16):Number(key.slice(1));return n<=0x10ffff?String.fromCodePoint(n):s;}
    return named[key]||s;
  }).replace(/\s+/g,' ').trim();
}
function excerpt(text) {
  const cleaned=plain(text);
  const sentence=cleaned.match(/^.*?[.!?](?=\s|$)/)?.[0];
  if(sentence && sentence.split(/\s+/).length<=24)return sentence;
  const words=cleaned.split(/\s+/).filter(Boolean);
  return words.slice(0,18).join(' ')+(words.length>18?'…':'');
}
function rssSummary(item) {
  const description=item.match(/<description[^>]*>([\s\S]*?)<\/description>/i)?.[1];
  const content=item.match(/<content:encoded[^>]*>([\s\S]*?)<\/content:encoded>/i)?.[1]||'';
  const para=[...content.matchAll(/<p(?:\s[^>]*)?>([\s\S]*?)<\/p>/gi)].map(m=>plain(m[1])).find(x=>x.length>65);
  return excerpt(description||para||'');
}
function extractNews(text) {
  if(FEED.kind==='rss'){
    return [...text.matchAll(/<item(?:\s[^>]*)?>([\s\S]*?)<\/item>/gi)].map(([,item])=>{
      const tag=k=>plain(item.match(new RegExp('<'+k+'[^>]*>([\\s\\S]*?)</'+k+'>','i'))?.[1]||'');
      return {title:tag('title'),date:tag('pubDate'),link:tag('link'),summary:FEED.url.includes('metr.org')?rssSummary(item):''};
    });
  }
  if(FEED.kind==='aisi'){
    return text.split(/class="work-card-wrapper\b/).slice(1).map(block=>({
      title:plain(block.match(/fs-list-field="title"[^>]*>([\s\S]*?)<\/h3>/)?.[1]||''),
      category:plain(block.match(/fs-list-field="category"[^>]*>([^<]*)</)?.[1]||''),
      summary:excerpt(block.match(/fs-list-field="description"[^>]*>([\s\S]*?)<\/p>/)?.[1]||''),
      date:plain(block.match(/fs-list-field="date"[^>]*>([^<]*)</)?.[1]||''),
      link:block.match(/href="(\/research\/[^"]+)"/)?.[1]
    }));
  }
  // Dated list rows use data-peek in the newsroom. The lead story uses an article header.
  const chunks=[...text.matchAll(/<article\b[^>]*>([\s\S]*?)<\/article>/g),...text.matchAll(/data-peek="true">([\s\S]*?<\/time>)/g)];
  return chunks.map(([,block])=>{
    const heading=block.match(/<h[23][^>]*>([\s\S]*?)<\/h[23]>/);
    const prior=heading?block.slice(0,heading.index):'';
    const links=[...prior.matchAll(/<a\b[^>]*href="([^"]+)"/g)];
    const category=block.match(/href="\/news\/([a-z-]+)"[^>]*>([A-Za-z &]+)<\/a>/);
    return {title:plain(heading?.[1]||''),category:category?.[2]||'',date:plain(block.match(/<time[^>]*>([^<]+)</)?.[1]||''),link:links.at(-1)?.[1]};
  });
}
async function observe(c) {
  const response=await fetch(FEED.url,{headers:{'User-Agent':'TRMNL-Fieldnotes/1.0 (https://github.com/ip999)'},signal:AbortSignal.timeout(15000)});
  if(!response.ok)throw Error();
  const articles=extractNews(await response.text()).filter(a=>a.title && Number.isFinite(Date.parse(a.date))).sort((a,b)=>Date.parse(b.date)-Date.parse(a.date));
  const category=(c.settings.news_category||'all').toLowerCase();
  const filtered=FEED.kind==='anthropic' && category!=='all'?articles.filter(a=>a.category.toLowerCase()===category):articles;
  if(articles.length && !filtered.length)return board('No recent headlines','No '+category+' stories in the current newsroom index.',[],'Anthropic');
  const seen=new Set(), unique=[];
  for(const item of filtered){
    const title=item.title.toLowerCase();
    // A prospectus, roadshow, pricing and closing can all describe one IPO.
    const key=FEED.kind==='anthropic' && /initial public offering|\bipo\b|s-1 with the sec|roadshow for/.test(title)?'ipo':title;
    if(!seen.has(key)){seen.add(key);unique.push(item);}
    if(unique.length===4)break;
  }
  if(!unique.length)throw Error();
  const published=a=>new Date(a.date).toISOString().slice(0,10);
  const lead=unique[0];
  const origin=new URL(FEED.url);
  const caption=(lead.category?lead.category+' · ':'Published ')+published(lead);
  const result=board(lead.title,caption,unique.slice(1).map(a=>[a.title,published(a)]),origin.hostname.replace(/^www\./,''));
  if(lead.link){
    try{
      const url=new URL(lead.link,origin);
      if(url.origin===origin.origin)result.article_url=url.href;
    } catch { /* A malformed publisher link must not suppress the dated headline. */ }
  }
  let summary=lead.summary;
  if(FEED.kind==='aisi' && result.article_url){
    if(!summary){
      try {
        const page=await fetch(result.article_url,{signal:AbortSignal.timeout(8000)});
        if(page.ok){
          const text=await page.text();
          const body=text.match(/class="[^"]*rtf-cms[^"]*"[^>]*>([\s\S]*?)<\/div>/i)?.[1]||'';
          const paragraph=body.match(/<p(?:\s[^>]*)?>([\s\S]*?)<\/p>/i)?.[1];
          summary=excerpt(paragraph||'');
        }
      } catch { /* Keep the index headline and its link. */ }
    }
    const qr=qrcode(0,'M');
    qr.addData(result.article_url);
    qr.make();
    result.qr=qr.createDataURL(3,12);
  }
  if(summary){
    result.caption=summary;
    result.stamp=[lead.category,published(lead)].filter(Boolean).join(' · ');
  }
  return result;
}
