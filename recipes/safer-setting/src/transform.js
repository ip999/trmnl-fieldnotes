const DECK = [
  [
    "Account recovery",
    "Check your recovery address",
    "Open your main email account’s security settings. Confirm the recovery address belongs to you and that you can still open its inbox."
  ],
  [
    "Sharing",
    "Review one shared folder",
    "Open its access list. Check who can read or edit, then remove a link you no longer need. Reopen the list to confirm the change."
  ],
  [
    "Device lock",
    "Set an automatic screen lock",
    "Choose a short idle timeout that fits your routine. Let the device sit, then check that returning requires your normal unlock method."
  ],
  [
    "Backups",
    "Restore one ordinary file",
    "Pick a non-sensitive file from a recent backup. Restore it to a different folder, open it and check its contents."
  ],
  [
    "App permissions",
    "Check microphone access",
    "Open your device’s privacy settings. Revoke microphone access for an app that has no reason to record sound. Check the resulting list."
  ],
  [
    "Updates",
    "Check your browser version",
    "Open the browser’s built-in update screen. Apply an available update, relaunch when prompted and check the version screen again."
  ],
  [
    "Sign-in",
    "Review signed-in devices",
    "Open the account’s own security page. Check each session’s device and date. Sign out a retired device you recognise."
  ],
  [
    "Messages",
    "Practise verifying a request",
    "Find the official number on a statement or saved contact. Store it so you can check a future urgent request through a separate channel."
  ],
  [
    "Photo privacy",
    "Check a photo before sharing",
    "Open a test photo’s information panel. If it includes coordinates, use your device’s location-removal option before sending a copy."
  ],
  [
    "Household devices",
    "Check your router’s support status",
    "Find the model on its label. Look it up on the manufacturer’s support page and check whether it still receives security updates."
  ],
  [
    "Lock screen",
    "Hide private notification previews",
    "Choose to show sensitive notification content only after unlocking. Send yourself a harmless message to test the result."
  ],
  [
    "Account security",
    "Add a second sign-in factor",
    "Use the service’s own security settings to enrol a supported factor. Save its recovery method somewhere you can reach if your phone is lost."
  ],
  [
    "Browsers",
    "Review installed extensions",
    "Open the extensions list. Remove one you no longer use, then review which sites the remaining extensions can access."
  ],
  [
    "Public computers",
    "Check your sign-out routine",
    "After using a shared computer, sign out of the service and close the browser. Check your account’s session list from your own device."
  ],
  [
    "Recovery plans",
    "Find your support contact",
    "Save the official account recovery page or workplace reporting channel. Confirm you could find it with your primary device unavailable."
  ],
  [
    "File sharing",
    "Check a document before sending",
    "Open the copy you plan to share. Check comments, tracked changes and recipient permissions before you send it."
  ]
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
