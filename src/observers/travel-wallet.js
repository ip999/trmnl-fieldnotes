async function observe(c) {
  const base=(c.settings.currency||'GBP').toUpperCase(), amount=number(c.settings.budget??100);
  if(!['GBP','USD','EUR','CAD'].includes(base)||amount<=0)throw Error();
  const dest=['EUR','USD','GBP','CHF'].filter(x=>x!==base).slice(0,3);
  const r=await readJSON('https://api.frankfurter.dev/v1/latest?base='+base+'&symbols='+dest.join(','));
  return board(amount.toLocaleString('en-GB')+' '+base,'Travel budget at reference rates',dest.map(k=>[k,(number(r.rates[k])*amount).toLocaleString('en-GB',{minimumFractionDigits:2,maximumFractionDigits:2})]),r.date);
}
