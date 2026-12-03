const SOURCES = [["Google Account Help", "https://support.google.com/accounts/answer/183723?hl=en"], ["Google Drive Help", "https://support.google.com/drive/answer/7166529?hl=en"], ["Apple Support", "https://support.apple.com/en-gb/guide/mac-help/mh11784/mac"], ["Microsoft Support", "https://support.microsoft.com/en-us/windows/experience/backup-recovery/backup-and-restore-with-file-history"], ["Apple Support", "https://support.apple.com/en-gb/guide/mac-help/mchla1b1e1fe/mac"], ["Chrome Help", "https://support.google.com/chrome/answer/95414?hl=en"], ["Google Account Help", "https://support.google.com/accounts/answer/3067630?hl=en"], ["US FTC", "https://consumer.ftc.gov/consumer-alerts/2026/01/how-handle-unexpected-calls-claim-your-money-risk"], ["Apple Support", "https://support.apple.com/en-gb/guide/personal-safety/ips0d7a5df82/web"], ["ASUS Networking", "https://www.asus.com/event/network/EOL-product/"], ["Apple Support", "https://support.apple.com/en-gb/guide/iphone/iph7c3d96bab/ios"], ["Google Account Help", "https://support.google.com/accounts/answer/1187538?hl=en"], ["Chrome Help", "https://support.google.com/chrome/answer/2664769?hl=en"], ["Chrome Help", "https://support.google.com/chrome/answer/6130773?hl=en"], ["Google Account Help", "https://support.google.com/accounts/answer/7682439?hl=en"], ["Microsoft Support", "https://support.microsoft.com/en-us/office/collab-files/remove-hidden-data-and-personal-information-by-inspecting-documents-presentations-or-workbooks"]];
const DECK = [
["Account recovery", "Check your recovery address", "Open your email account’s recovery settings. Check that the recovery inbox is one you control and can open if your main account is locked.", 0],
["Sharing", "Review one shared folder", "In Google Drive, open a folder’s sharing settings. If everyone who needs it has named access, switch general access to Restricted and save.", 1],
["Device lock", "Test your automatic screen lock", "Set a short idle timeout and require a password when the screen wakes. Let your computer go idle, then check that it asks you to unlock it.", 2],
["Backups", "Restore one ordinary file", "Use your backup tool to restore a test file to a different folder. Open the restored copy and check the contents while the original stays in place.", 3],
["App permissions", "Check microphone access", "Open your device’s list of apps with microphone permission. Switch off access for one that has no recording feature you use.", 4],
["Updates", "Finish a browser update", "In desktop Chrome, open About Google Chrome. If an update is waiting, relaunch the browser and reopen that page to confirm it finished.", 5],
["Sign-in", "Review signed-in devices", "Open your account’s device list. If a phone you retired still has sessions, sign out each of those sessions from your current device.", 6],
["Messages", "Save a number you can verify", "Find your bank’s contact number on your card or statement. Save it for checking unexpected messages that ask you to call or make a payment.", 7],
["Photo privacy", "Check a photo before sharing", "On iPhone, open a photo’s info to see whether it includes a location. In the sharing options, turn Location off to send a copy without the coordinates.", 8],
["Household devices", "Check your router’s support status", "Find your router’s model and hardware revision. Look them up on the maker’s support site to see whether that version still gets firmware updates.", 9],
["Lock screen", "Hide private notification previews", "Set notification previews to appear only after you unlock your phone. Send a harmless test message and check what appears while it is locked.", 10],
["Account security", "Find your spare sign-in codes", "If you use Google’s two-step verification, find your backup codes. Keep a copy somewhere secure that you can reach if you lose your phone.", 11],
["Browsers", "Review installed extensions", "Open your browser’s extension list. Remove an extension you no longer use, then check which sites a remaining extension can read or change.", 12],
["Borrowed devices", "Close a guest session", "On a trusted borrowed computer, use Chrome’s Guest mode. Close all Guest windows when finished to clear that session’s local cookies and history.", 13],
["Recovery plans", "Find your account recovery route", "Find the account recovery page through your provider’s help centre. Save its address somewhere you could reach if locked out of the account.", 14],
["File sharing", "Inspect the copy you plan to send", "In desktop Word for Windows, run Document Inspector on a copy. Review comments and tracked changes, remove what is private, then inspect the copy again.", 15]
];
const LEARNING = false;
const ACTION = true;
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
