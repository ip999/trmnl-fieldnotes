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
