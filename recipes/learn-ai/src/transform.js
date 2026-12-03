const DECK = [
  [
    "Training data",
    "How does a spam filter learn from examples?",
    "Labelled messages pair text with a spam or inbox decision. The model learns patterns that help predict the label on new mail."
  ],
  [
    "Features",
    "What can a model learn from besides raw text?",
    "A feature is a measurable input, such as message length or the number of links. Useful features capture signals available at prediction time."
  ],
  [
    "Regression",
    "Is predicting tomorrow’s temperature classification or regression?",
    "Regression predicts a numerical quantity. Predicting whether tomorrow will be frosty turns the task into classification."
  ],
  [
    "Generalisation",
    "Why test a model on examples it has never seen?",
    "The goal is to estimate performance on future cases. Recognising training examples alone tells you little about that."
  ],
  [
    "Overfitting",
    "Training scores rise while validation scores fall. Why?",
    "The model may be fitting quirks in the training sample. Those quirks can disappear when the model sees fresh data."
  ],
  [
    "Data leakage",
    "Why split hospital records by patient?",
    "Visits from the same patient can be unusually similar. Putting one person in both sets can make test results look better than real deployment."
  ],
  [
    "Baselines",
    "What should a forecasting model beat first?",
    "Compare it with a simple prediction available at the same time, such as yesterday’s value. A baseline puts model complexity in context."
  ],
  [
    "Class imbalance",
    "Can a model be 99% accurate and miss every fault?",
    "Yes. If only one in a hundred parts is faulty, always predicting “fine” gives 99% accuracy and catches zero faults."
  ],
  [
    "Precision",
    "A filter flags ten emails. Eight really are spam. Its precision?",
    "Eight out of ten, or 80%. Precision asks how many flagged cases were actually positive."
  ],
  [
    "Recall",
    "A mailbox has twenty spam messages. The filter catches eight. Its recall?",
    "Eight out of twenty, or 40%. Recall asks how many actual positives the filter found."
  ],
  [
    "Thresholds",
    "What happens if a screening threshold is lowered?",
    "More cases qualify as positive. On the same scored examples, recall can rise while additional false alarms may reduce precision."
  ],
  [
    "Calibration",
    "What would a well-calibrated 70% forecast mean?",
    "Across many comparable predictions assigned 70%, the event happens roughly seven times in ten."
  ],
  [
    "Tokens",
    "Does a language model read one word at a time?",
    "Text is represented as tokens. A token can be a word, part of a word, punctuation or another text fragment."
  ],
  [
    "Embeddings",
    "Why represent a document as a list of numbers?",
    "An embedding places it in a learned space. Nearby vectors can help retrieve documents with related meanings."
  ],
  [
    "Context",
    "Why might a model miss a fact mentioned early in a long chat?",
    "Only information supplied within its context is directly available. Older material may be omitted or summarised."
  ],
  [
    "Retrieval",
    "How can an assistant answer from a handbook updated today?",
    "Retrieve relevant passages at answer time and provide them as context. The model can use the new text without retraining."
  ],
  [
    "Fine-tuning",
    "What changes when a model is fine-tuned?",
    "Additional training updates some or all learned parameters. A prompt changes the input for a particular run."
  ],
  [
    "Sampling",
    "Why can the same prompt give different completions?",
    "A generator can sample from several plausible next tokens. Repeating that choice produces different sequences."
  ],
  [
    "Verification",
    "How should you check a citation in a generated answer?",
    "Open the source. Confirm it exists and supports the specific claim. A plausible title and confident wording supply no evidence by themselves."
  ],
  [
    "Distribution shift",
    "Why can a good model degrade after deployment?",
    "The people, equipment or conditions producing its inputs can change. Evaluate it on recent examples from the setting where it runs."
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
