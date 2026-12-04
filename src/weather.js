async function forecast(c,count=1) {
  const {lat,lon,now,state}=c;
  const location=lat.toFixed(3)+','+lon.toFixed(3);
  let cache=state.forecast;
  if(cache?.location!==location || !Array.isArray(cache.hours))cache=null;
  if(!cache || +now>=cache.expires){
    const url='https://api.met.no/weatherapi/locationforecast/2.0/compact?lat='+lat.toFixed(3)+'&lon='+lon.toFixed(3);
    const headers={'User-Agent':'TRMNL-Fieldnotes/1.0 (https://github.com/ip999)'};
    if(cache?.modified)headers['If-Modified-Since']=cache.modified;
    const response=await fetch(url,{headers,signal:AbortSignal.timeout(10000)});
    if(!response.ok && !(cache && response.status===304))throw Error('Forecast unavailable');
    const expires=Date.parse(response.headers?.get('expires')) || +now+3600000;
    if(response.status===304)cache={...cache,expires};
    else {
      const data=await response.json();
      const hours=data.properties.timeseries.filter(p=>p.data.next_1_hours && Date.parse(p.time)>+now-3600000).slice(0,48).map(p=>{
        const d=p.data.instant.details;
        return [p.time,number(d.air_temperature),number(d.relative_humidity),number(d.wind_speed),number(d.cloud_area_fraction),number(p.data.next_1_hours.details.precipitation_amount)];
      });
      cache={location,expires,modified:response.headers?.get('last-modified')||'',hours};
    }
  }
  c.nextState.forecast=cache;
  const hours=cache.hours.filter(h=>Date.parse(h[0])>+now-3600000).slice(0,count);
  if(hours.length!==count || Date.parse(hours[0][0])>+now || hours.some((h,i)=>i>0 && Date.parse(h[0])-Date.parse(hours[i-1][0])!==3600000))throw Error('Incomplete forecast window');
  return hours.map(([at,temp,humidity,wind,cloud,rain])=>({at,temp,humidity,wind,cloud,rain}));
}
// Approximate solar altitude, including longitude and the equation of time.
function altitude(at,lat,lon) {
  const d=new Date(at), rad=Math.PI/180, n=(d-Date.UTC(d.getUTCFullYear(),0,1))/day+1;
  const b=2*Math.PI*(n-81)/364, eq=9.87*Math.sin(2*b)-7.53*Math.cos(b)-1.5*Math.sin(b);
  const h=(d.getUTCHours()+d.getUTCMinutes()/60+lon/15+eq/60-12)*15*rad;
  const dec=23.44*rad*Math.sin(2*Math.PI*(284+n)/365);
  return Math.asin(Math.sin(lat*rad)*Math.sin(dec)+Math.cos(lat*rad)*Math.cos(dec)*Math.cos(h))/rad;
}
