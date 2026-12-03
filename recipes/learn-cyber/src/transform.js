const DECK = [
  [
    "Unique passwords",
    "Why give each account a different password?",
    "A leak at one service can expose a reused password elsewhere. Unique generated passwords keep that damage confined to one login."
  ],
  [
    "Password managers",
    "What makes a password manager useful?",
    "It can generate and store long unique passwords. Protect the vault with a strong master password and enable a second factor where offered."
  ],
  [
    "Multiple factors",
    "Why are two passwords still one kind of factor?",
    "Both prove knowledge. A separate possession factor, such as a registered security key, asks for a different kind of proof."
  ],
  [
    "Passkeys",
    "What stays on your side when you sign in with a passkey?",
    "The private credential signs a challenge. The service verifies the signature with a public key associated with your account."
  ],
  [
    "Recovery",
    "Where should you keep one-time recovery codes?",
    "Keep them somewhere protected that you can reach if your usual sign-in device is lost. Treat each unused code like a spare key."
  ],
  [
    "Unexpected prompts",
    "An approval request appears during lunch. What now?",
    "Deny a sign-in you did not initiate. Review account activity through the official app and report the unexpected request."
  ],
  [
    "Phishing",
    "A message says your parcel fee is overdue. How do you check?",
    "Open the carrier’s app or type its known address yourself. Check your shipment there before sharing payment details."
  ],
  [
    "Verification",
    "A colleague urgently requests a bank-detail change. What helps?",
    "Confirm through a previously known phone number or separate trusted channel. Contact details in the request may belong to someone else."
  ],
  [
    "Updates",
    "Why update a device that already works?",
    "Updates can repair security flaws as well as add features. Enable automatic updates where practical and restart when required."
  ],
  [
    "Support life",
    "What changes when a device stops receiving security updates?",
    "Newly discovered weaknesses may remain exposed. Plan a supported replacement or restrict what the device can access."
  ],
  [
    "Least privilege",
    "Why use an ordinary account for routine work?",
    "It limits the changes a mistake or unwanted program can make. Elevate privileges only for a specific administrative task."
  ],
  [
    "Sharing",
    "A project has ended. Which document setting deserves a look?",
    "Review who can open its files. Remove obsolete collaborators and public links that the project no longer needs."
  ],
  [
    "Backups",
    "How do you know a backup is usable?",
    "Restore a sample into a separate location and open it. A successful backup notification alone cannot demonstrate a successful recovery."
  ],
  [
    "Separate copies",
    "Why keep a backup separate from the working device?",
    "A fault, theft or unwanted change can affect the original and connected copies together. An isolated copy gives recovery another route."
  ],
  [
    "Device encryption",
    "What does disk encryption protect on a lost laptop?",
    "It protects stored data when the decryption key is unavailable. Lock the device and protect the account that unlocks it."
  ],
  [
    "Browser signals",
    "What does HTTPS tell you about a website?",
    "The browser has an encrypted connection to the named site. A deceptive site can also have a valid certificate."
  ],
  [
    "Permissions",
    "A torch app asks for your address book. What should you consider?",
    "Match each permission to a feature you intend to use. Deny unnecessary access and review older grants in device settings."
  ],
  [
    "Session controls",
    "You signed in on a borrowed computer. What next?",
    "Sign out. From your own device, review active sessions and revoke the borrowed computer’s session if it remains listed."
  ],
  [
    "Incident reporting",
    "You entered a work password on a suspicious page. Who needs to know?",
    "Use the organisation’s known reporting channel promptly. Follow its recovery steps so responders can protect the account and related sessions."
  ],
  [
    "Logs",
    "Why keep timestamps with security events?",
    "They help responders reconstruct the order of events across devices. Consistent time zones and synchronised clocks make that comparison easier."
  ]
];
const LEARNING = true;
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
