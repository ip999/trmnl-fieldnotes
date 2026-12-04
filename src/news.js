function plain(text) {
  const named={amp:'&',quot:'"',apos:"'",lt:'<',gt:'>','nbsp':' '};
  return text.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g,'$1').replace(/<[^>]+>/g,' ').replace(/&(#x[\da-f]+|#\d+|\w+);/gi,(s,key)=>{
    if(key.startsWith('#')){const n=key[1]==='x'?parseInt(key.slice(2),16):Number(key.slice(1));return n<=0x10ffff?String.fromCodePoint(n):s;}
    return named[key]||s;
  }).replace(/\s+/g,' ').trim();
}
function extractNews(text) {
  if(FEED.kind==='rss'){
    return [...text.matchAll(/<item(?:\s[^>]*)?>([\s\S]*?)<\/item>/gi)].map(([,item])=>{
      const tag=k=>plain(item.match(new RegExp('<'+k+'[^>]*>([\\s\\S]*?)</'+k+'>','i'))?.[1]||'');
      return {title:tag('title'),date:tag('pubDate'),link:tag('link')};
    });
  }
  if(FEED.kind==='aisi'){
    return text.split(/class="work-card-wrapper\b/).slice(1).map(block=>({
      title:plain(block.match(/fs-list-field="title"[^>]*>([\s\S]*?)<\/h3>/)?.[1]||''),
      category:plain(block.match(/fs-list-field="category"[^>]*>([^<]*)</)?.[1]||''),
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
    return {title:plain(heading?.[1]||''),date:plain(block.match(/<time[^>]*>([^<]+)</)?.[1]||''),link:links.at(-1)?.[1]};
  });
}
async function observe(c) {
  const response=await fetch(FEED.url,{headers:{'User-Agent':'TRMNL-Fieldnotes/1.0 (https://github.com/ip999)'},signal:AbortSignal.timeout(15000)});
  if(!response.ok)throw Error();
  const articles=extractNews(await response.text()).filter(a=>a.title && Number.isFinite(Date.parse(a.date))).sort((a,b)=>Date.parse(b.date)-Date.parse(a.date));
  const unique=articles.filter((a,i)=>articles.findIndex(b=>a.title===b.title)===i).slice(0,4);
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
  return result;
}
