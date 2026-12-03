# Learn AI

Learn one AI concept at a time through twenty worked questions. Read the explanation immediately or reveal it later. Every fourth day revisits an earlier card.

![Full screen](screen.png)

## Install

Import [the ZIP](../../dist/learn-ai.zip) into a private plugin. See the [publishing guide](../../PUBLISHING.md) for review and sync.

- Start at card offset — default `0`
- Answer display — default `fact`
- Reveal hour (local, 0–23) — default `16`

## Listing and data

Use the opening paragraph as the listing description. Refresh every 60 minutes. Source and attribution: [Google ML glossary · NIST](https://developers.google.com/machine-learning/glossary). The recipe runs inside TRMNL Serverless. Time labels use the device owner’s IANA time zone when supplied, otherwise UTC. Source-specific time scales are labelled on screen.

## Deck

The first successful refresh anchors day one in saved state. Cards advance at local midnight. The offset changes the starting card.

- **How does a spam filter learn from examples?** Labelled messages pair text with a spam or inbox decision. The model learns patterns that help predict the label on new mail.
- **What can a model learn from besides raw text?** A feature is a measurable input, such as message length or the number of links. Useful features capture signals available at prediction time.
- **Is predicting tomorrow’s temperature classification or regression?** Regression predicts a numerical quantity. Predicting whether tomorrow will be frosty turns the task into classification.
- **Why test a model on examples it has never seen?** The goal is to estimate performance on future cases. Recognising training examples alone tells you little about that.
- **Training scores rise while validation scores fall. Why?** The model may be fitting quirks in the training sample. Those quirks can disappear when the model sees fresh data.
- **Why split hospital records by patient?** Visits from the same patient can be unusually similar. Putting one person in both sets can make test results look better than real deployment.
- **What should a forecasting model beat first?** Compare it with a simple prediction available at the same time, such as yesterday’s value. A baseline puts model complexity in context.
- **Can a model be 99% accurate and miss every fault?** Yes. If only one in a hundred parts is faulty, always predicting “fine” gives 99% accuracy and catches zero faults.
- **A filter flags ten emails. Eight really are spam. Its precision?** Eight out of ten, or 80%. Precision asks how many flagged cases were actually positive.
- **A mailbox has twenty spam messages. The filter catches eight. Its recall?** Eight out of twenty, or 40%. Recall asks how many actual positives the filter found.
- **What happens if a screening threshold is lowered?** More cases qualify as positive. On the same scored examples, recall can rise while additional false alarms may reduce precision.
- **What would a well-calibrated 70% forecast mean?** Across many comparable predictions assigned 70%, the event happens roughly seven times in ten.
- **Does a language model read one word at a time?** Text is represented as tokens. A token can be a word, part of a word, punctuation or another text fragment.
- **Why represent a document as a list of numbers?** An embedding places it in a learned space. Nearby vectors can help retrieve documents with related meanings.
- **Why might a model miss a fact mentioned early in a long chat?** Only information supplied within its context is directly available. Older material may be omitted or summarised.
- **How can an assistant answer from a handbook updated today?** Retrieve relevant passages at answer time and provide them as context. The model can use the new text without retraining.
- **What changes when a model is fine-tuned?** Additional training updates some or all learned parameters. A prompt changes the input for a particular run.
- **Why can the same prompt give different completions?** A generator can sample from several plausible next tokens. Repeating that choice produces different sequences.
- **How should you check a citation in a generated answer?** Open the source. Confirm it exists and supports the specific claim. A plausible title and confident wording supply no evidence by themselves.
- **Why can a good model degrade after deployment?** The people, equipment or conditions producing its inputs can change. Evaluate it on recent examples from the setting where it runs.
