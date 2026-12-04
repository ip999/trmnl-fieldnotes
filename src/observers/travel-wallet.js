async function observe(c) {
  const base=(c.settings.currency||'GBP').toUpperCase(), amount=number(c.settings.budget??100);
  const dest=(c.settings.destination || (base==='EUR'?'USD':'EUR')).toUpperCase();
  const currencies=['GBP','EUR','USD','CAD','CHF','JPY','AUD','NZD','SEK','NOK','PLN','CZK'];
  if(!currencies.includes(base)||!currencies.includes(dest)||amount<=0)throw Error();
  if(base===dest)return board('Same currency','Select a destination different from your home currency.',[],'Settings');
  const r=await readJSON('https://api.frankfurter.dev/v1/latest?base='+base+'&symbols='+dest);
  const rate=number(r.rates[dest]);
  const money=n=>new Intl.NumberFormat('en-GB',{style:'currency',currency:dest,currencyDisplay:'code'}).format(n);
  return board(money(amount*rate),amount.toLocaleString('en-GB')+' '+base+' trip budget', [1,10,50].map(n=>[n+' '+base,money(n*rate)]),'Reference rate · '+r.date);
}
