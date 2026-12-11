// A deterministic Fisher–Yates shuffle keeps only a small seed in saved state.
function permutation(size, seed, cycle) {
  let state = (seed + Math.imul(cycle, 0x9e3779b9)) >>> 0;
  const order = Array.from({length: size}, (_, i) => i);
  for (let i = size - 1; i > 0; i--) {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = Math.imul(state ^ state >>> 15, state | 1);
    value ^= value + Math.imul(value ^ value >>> 7, value | 61);
    const random = ((value ^ value >>> 14) >>> 0) / 4294967296;
    const j = Math.floor(random * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

function positionAt(dayIndex, state) {
  const {size, seed, order, opening} = state;
  if (order === 'published') return (dayIndex + opening) % size;
  const cycle = Math.floor(dayIndex / size);
  const cards = permutation(size, seed, cycle);
  if (!cycle && opening >= 0 && opening < size) {
    const i = cards.indexOf(opening);
    [cards[0], cards[i]] = [cards[i], cards[0]];
  }
  if (cycle && dayIndex % size < 2) {
    const last = cycle === 1 ? positionAt(size - 1,state) : permutation(size,seed,cycle-1)[size-1];
    if (cards[0] === last) [cards[0],cards[1]] = [cards[1],cards[0]];
  }
  return cards[dayIndex % size];
}

function previousPosition(elapsed, state, offset) {
  if (!LEARNING) return (elapsed + offset) % 16;
  const rhythm = state.rhythm || 'classic';
  let lesson = elapsed;
  if (rhythm === 'spaced') {
    const studyDay = elapsed % 2 ? elapsed - (elapsed >= 7 ? 7 : 1) : elapsed;
    lesson = Math.floor(studyDay / 2);
  } else if (rhythm === 'classic') {
    lesson = elapsed - Math.floor(elapsed / 4) - (elapsed % 4 === 3 ? 3 : 0);
  }
  const size = state.rhythm ? DECK.length : 20;
  return ((lesson + offset + (state.shift || 0)) % size + size) % size;
}

async function observe(c) {
  let today;
  try {
    const parts = new Intl.DateTimeFormat('en', {
      timeZone: c.zone, year: 'numeric', month: 'numeric', day: 'numeric'
    }).formatToParts(c.now);
    const calendar = Object.fromEntries(parts.map(part => [part.type, part.value]));
    today = Math.floor(Date.UTC(+calendar.year, +calendar.month - 1, +calendar.day) / day);
  } catch {
    today = Math.floor(c.now.getTime() / day);
  }
  const size = DECK.length;
  const order = c.settings.order === 'published' ? 'published' : 'shuffle';
  const inputOffset = Number(c.settings.offset);
  const offset = Number.isInteger(inputOffset) && inputOffset >= 0 && inputOffset < size ? inputOffset : 0;
  const prior = c.state;
  let state = prior;

  if (prior.size !== size || prior.order !== order || (order === 'published' && prior.offset !== offset)) {
    let opening = order === 'published' ? offset : -1;
    if (order === 'shuffle' && prior.order && (prior.size !== size || prior.order !== order)) {
      opening = positionAt(Math.max(0,today-prior.start),prior);
    } else if (order === 'shuffle' && !prior.order && Number.isInteger(prior.first)) {
      opening = previousPosition(Math.max(0,today-prior.first),prior,offset);
    }
    const seed = Number.isInteger(prior.seed) ? prior.seed : Math.floor(Math.random()*4294967296);
    state = {start:today, size, order, offset, opening, seed};
  }
  const position = positionAt(Math.max(0,today-state.start),state);
  const [topic,title,body,sourceIndex] = DECK[position];
  const [source,link] = SOURCES[sourceIndex];
  const label = ACTION ? 'Daily action' : 'Daily fact';
  return {...board(title,body,[],label+' · '+(position+1)+' / '+size), topic,source,link,trmnl_state:state};
}
