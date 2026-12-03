const DECK = [
  [
    "Venus",
    "A day can outlast a year",
    "Venus takes about 243 Earth days to spin once relative to the stars. It completes an orbit around the Sun in about 225 Earth days.",
    "NASA Venus",
    "https://science.nasa.gov/venus/facts/"
  ],
  [
    "Venus",
    "A sunrise is a different kind of clock",
    "Venus spins backwards relative to its orbit. The interval between its sunrises is about 117 Earth days, shorter than its rotation relative to the stars.",
    "NASA Venus",
    "https://science.nasa.gov/venus/facts/"
  ],
  [
    "Moon",
    "The Moon turns as it orbits",
    "One rotation takes about as long as one trip around Earth. This synchronous rotation keeps roughly the same lunar hemisphere facing us.",
    "NASA Moon",
    "https://science.nasa.gov/moon/facts/"
  ],
  [
    "Moon",
    "The far side gets sunlight",
    "As the Moon travels around Earth, the Sun lights different parts of both hemispheres. Far side describes its direction from Earth.",
    "NASA Moon",
    "https://science.nasa.gov/moon/facts/"
  ],
  [
    "Mars",
    "Sunsets can look blue on Mars",
    "Fine dust scatters sunlight in the Martian atmosphere. Near the setting Sun, blue light reaches the eye more readily than the warmer colours.",
    "NASA Mars",
    "https://science.nasa.gov/mars/facts/"
  ],
  [
    "Mars",
    "Mars has seasons too",
    "Its rotation axis tilts about 25 degrees. That tilt changes the angle of sunlight each hemisphere receives during the Martian year.",
    "NASA Mars",
    "https://science.nasa.gov/mars/facts/"
  ],
  [
    "Mercury",
    "The Sun rises slowly on Mercury",
    "One sunrise-to-sunrise cycle lasts about 176 Earth days. Mercury completes roughly two orbits during that interval.",
    "NASA Mercury",
    "https://science.nasa.gov/mercury/facts/"
  ],
  [
    "Mercury",
    "The closest planet has ice",
    "Deep craters near Mercury’s poles have floors that stay in shadow. Water ice can survive in those cold traps.",
    "NASA Mercury",
    "https://science.nasa.gov/mercury/facts/"
  ],
  [
    "Saturn",
    "A giant planet with a low mean density",
    "Saturn’s average density is lower than that of liquid water. The average includes its vast envelope of light gases.",
    "NASA Saturn",
    "https://science.nasa.gov/saturn/facts/"
  ],
  [
    "Saturn",
    "A hexagon circles a pole",
    "Saturn’s north polar atmosphere has a six-sided jet stream. The pattern spans tens of thousands of kilometres.",
    "NASA Saturn",
    "https://science.nasa.gov/saturn/facts/"
  ],
  [
    "Uranus",
    "A planet rolls through its seasons",
    "Uranus’s rotational axis is tilted about 98 degrees. Near a solstice, one pole faces the Sun for years at a time.",
    "NASA Uranus",
    "https://science.nasa.gov/uranus/facts/"
  ],
  [
    "Neptune",
    "One year lasts several human generations",
    "Neptune takes about 165 Earth years to orbit the Sun. It completed its first full orbit since discovery in 2011.",
    "NASA Neptune",
    "https://science.nasa.gov/neptune/facts/"
  ],
  [
    "Oceans",
    "Tides can arrive in different rhythms",
    "Depending on the coast, a lunar day can have one high tide, two similar high tides, or two very different highs.",
    "NOAA Ocean Service",
    "https://oceanservice.noaa.gov/education/tutorial_tides/tides07_cycles.html"
  ],
  [
    "Oceans",
    "Water carries sound faster than air",
    "Sound travels at about 1,500 metres per second in seawater. Temperature, salinity and pressure change the exact speed.",
    "NOAA Ocean Service",
    "https://oceanservice.noaa.gov/facts/sound.html"
  ],
  [
    "Time",
    "A leap year has a century exception",
    "In the Gregorian calendar, century years need to be divisible by 400 to gain a leap day. The rule made 2000 a leap year and 1900 a common year.",
    "US Naval Observatory",
    "https://aa.usno.navy.mil/faq/leap_years"
  ],
  [
    "Time",
    "The equinox rarely splits daylight exactly in half",
    "Sunrise counts from the first visible edge of the Sun, and the atmosphere bends its light. Both effects lengthen measured daylight.",
    "US Naval Observatory",
    "https://aa.usno.navy.mil/faq/equinoxes"
  ]
];
const LEARNING = false;
const ACTION = false;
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
