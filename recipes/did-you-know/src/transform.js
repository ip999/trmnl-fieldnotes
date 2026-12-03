const SOURCES = [["NASA Venus", "https://science.nasa.gov/venus/facts/"], ["NASA Venus", "https://nssdc.gsfc.nasa.gov/planetary/factsheet/venusfact.html"], ["NASA Moon", "https://science.nasa.gov/moon/facts/"], ["NASA Mars", "https://science.nasa.gov/resource/sunset-at-mars-gale-crater-curiosity/"], ["NASA Mars", "https://science.nasa.gov/mars/facts/"], ["NASA Mercury", "https://science.nasa.gov/mercury/facts/"], ["NASA Mercury", "https://www.jpl.nasa.gov/news/nasa-spacecraft-finds-new-mercury-water-ice-evidence/"], ["NASA Saturn", "https://science.nasa.gov/saturn/facts/"], ["NASA Uranus", "https://science.nasa.gov/uranus/facts/"], ["NASA Neptune", "https://science.nasa.gov/neptune/facts/"], ["NOAA Ocean Service", "https://oceanservice.noaa.gov/education/tutorial_tides/tides07_cycles.html"], ["NOAA Ocean Service", "https://oceanservice.noaa.gov/facts/sound.html"], ["US Naval Observatory", "https://aa.usno.navy.mil/faq/leap_years"], ["US Naval Observatory", "https://aa.usno.navy.mil/faq/equinoxes"]];
const DECK = [
["Venus", "A day can outlast a year", "Venus takes about 243 Earth days to spin once relative to the stars. It completes an orbit around the Sun in about 225 Earth days.", 0],
["Venus", "A sunrise is a different kind of clock", "Venus spins backwards relative to its orbit. The interval between its sunrises is about 117 Earth days, shorter than its rotation relative to the stars.", 1],
["Moon", "The Moon turns as it orbits", "One rotation takes about as long as one trip around Earth. This synchronous rotation keeps roughly the same lunar hemisphere facing us.", 2],
["Moon", "The far side gets sunlight", "As the Moon travels around Earth, the Sun lights different parts of both hemispheres. Far side describes its direction from Earth.", 2],
["Mars", "Sunsets can look blue on Mars", "Fine dust scatters sunlight in the Martian atmosphere. Near the setting Sun, blue light reaches the eye more readily than the warmer colours.", 3],
["Mars", "Mars has seasons too", "Its rotation axis tilts about 25 degrees. That tilt changes the angle of sunlight each hemisphere receives during the Martian year.", 4],
["Mercury", "One sunrise for two Mercury years", "One sunrise-to-sunrise cycle lasts about 176 Earth days. Mercury completes roughly two orbits during that interval.", 5],
["Mercury", "The closest planet has ice", "NASA’s MESSENGER spacecraft found evidence of water ice near Mercury’s north pole. Deep crater floors there stay in permanent shadow.", 6],
["Saturn", "A giant planet with a low mean density", "Saturn’s average density is lower than that of liquid water. The average includes its vast envelope of light gases.", 7],
["Saturn", "A hexagon circles a pole", "Saturn’s north polar atmosphere has a six-sided jet stream. The pattern spans tens of thousands of kilometres.", 7],
["Uranus", "A planet rolls through its seasons", "Uranus’s rotational axis is tilted about 98 degrees. Near a solstice, one pole faces the Sun for years at a time.", 8],
["Neptune", "One year lasts several human generations", "Neptune takes about 165 Earth years to orbit the Sun. It completed its first full orbit since discovery in 2011.", 9],
["Oceans", "Tides can arrive in different rhythms", "Depending on the coast, a lunar day can have one high tide, two similar high tides, or two very different highs.", 10],
["Oceans", "Water carries sound faster than air", "Sound travels about 1,500 metres per second in seawater, compared with about 340 metres per second in air. Temperature and pressure affect the speed underwater.", 11],
["Time", "A leap year has a century exception", "In the Gregorian calendar, century years need to be divisible by 400 to gain a leap day. The rule made 2000 a leap year and 1900 a common year.", 12],
["Time", "The equinox rarely splits daylight exactly in half", "Sunrise counts from the first visible edge of the Sun, and the atmosphere bends its light. Both effects lengthen measured daylight.", 13]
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

// Calendar days advance at local midnight, including on daylight-saving transitions.
function integerSetting(value, fallback, maximum) {
  if (value == null || value === '') return fallback;
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed >= 0 && parsed <= maximum ? parsed : fallback;
}

function lessonForDay(elapsed, rhythm) {
  if (rhythm === 'daily') return {index: elapsed, review: false};
  if (rhythm === 'classic') {
    const review = elapsed % 4 === 3;
    return {index: elapsed - Math.floor(elapsed / 4) - (review ? 3 : 0), review};
  }
  const review = elapsed % 2 === 1;
  // For the first week, revisit yesterday. Then every new lesson returns seven days later.
  const studyDay = review ? elapsed - (elapsed >= 7 ? 7 : 1) : elapsed;
  return {index: Math.floor(studyDay / 2), review};
}

async function observe(c) {
  const local = new Intl.DateTimeFormat('en-CA', {
    timeZone: c.zone, year: 'numeric', month: '2-digit', day: '2-digit'
  }).format(c.now);
  const today = Math.floor(Date.parse(local + 'T00:00:00Z') / day);
  const existing = Number.isInteger(c.state.first);
  const first = existing ? Math.min(today, c.state.first) : today;
  const elapsed = today - first;
  const offset = integerSetting(c.settings.offset, 0, DECK.length - 1);
  const requested = c.settings.rhythm;
  const previous = c.state.rhythm;
  const rhythm = !LEARNING ? 'daily' : ['spaced', 'daily', 'classic'].includes(requested)
    ? requested : previous || (existing ? 'classic' : 'spaced');
  const lesson = lessonForDay(elapsed, rhythm);

  // Upgrades carry forward the displayed card in the original 20-card deck.
  // A pace change keeps the current card, then follows the selected timetable.
  let shift = Number.isInteger(c.state.shift) ? c.state.shift : 0;
  if (LEARNING && existing && !previous) {
    const oldPosition = (lessonForDay(elapsed, 'classic').index + offset) % 20;
    shift = oldPosition - lesson.index - offset;
  } else if (LEARNING && previous && previous !== rhythm) {
    shift += lessonForDay(elapsed, previous).index - lesson.index;
  }
  const position = ((lesson.index + offset + shift) % DECK.length + DECK.length) % DECK.length;
  const [topic, question, answer, sourceIndex] = DECK[position];
  const [source, link] = SOURCES[sourceIndex] || [];
  const hour = Number(new Intl.DateTimeFormat('en-GB', {
    timeZone: c.zone, hour: '2-digit', hourCycle: 'h23'
  }).format(c.now));
  const reveal = integerSetting(c.settings.reveal, 16, 23);
  const hidden = LEARNING && c.settings.mode === 'scheduled' && hour < reveal;
  const stage = hidden ? 'Recall' : LEARNING ? (lesson.review ? 'Review' : 'Study') : ACTION ? 'Daily action' : 'Daily fact';
  const caption = hidden ? 'Answer appears after ' + String(reveal).padStart(2, '0') + ':00 local time.' : answer;
  return {
    ...board(question, caption, [], stage + ' · ' + (position + 1) + ' / ' + DECK.length),
    topic: hidden ? 'Recall' : topic,
    source: hidden ? 'Question' : source,
    link: hidden ? undefined : link,
    trmnl_state: LEARNING ? {first, rhythm, shift} : {first}
  };
}
