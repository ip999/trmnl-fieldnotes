# Verification

The 3 December 2026 build passed the following local checks.

- **29 independent import ZIPs.** The tests reopen every archive, enforce the flat file list and size limit, compare every byte with its recipe source and read its settings.
- **464 browser layout checks.** Each recipe’s transformed data is passed through its actual Liquid views. Chromium measures the headline, caption and footer in four slots, two orientations and two screen models. OG uses 800 × 480. X uses its 1040 × 780 logical CSS geometry, corresponding to 1872 × 1404 physical pixels. [Official model definitions](https://trmnl.com/api/models)
- **462 distinct cards.** The 220 AI lessons, 210 cyber security scenarios and two 16-card daily decks are rendered in both tight OG quadrant geometries (385 × 225 and 225 × 385). Tests exercise full study and review cycles, hidden answers, source links, offsets, local reveal hour, pace changes and migration from the original 20-card decks.
- **464 additional framework checks.** The same four views run inside the official TRMNL Framework 3.4.7 stylesheet across OG and X in landscape and portrait. A separate fixture exercises an unusually long publisher headline. [Framework releases](https://trmnl.com/framework/releases/)
- **Data and calculations.** 23 network-backed recipes were exercised against live public sources. Tests replay those captures offline. eBird has a separate illustrative fixture and a missing-key test. The other five recipes are the four card decks and the locally calculated lunar recipe. Additional assertions cover missing pollen versus zero, zero earthquakes, no close approaches, a holiday today, exchange arithmetic, gapped grid forecasts, a zero river reading and an empty sightings list.
- **Failure behaviour.** Simulated fetch failures check the no-reading state. Weather tests replay a cached forecast and verify its saved-state size. News fixtures preserve the markup needed to rerun the source parsers. Local screenshots are 800 × 480 Chromium captures of the corresponding full Liquid render.

The public-source smoke check was repeated during the polish pass. It reached all 23 public data integrations.

The local suite exercises package contents, logic and browser layouts. Account import, TRMNL's hosted Serverless environment, official device rendering and the marketplace review agent still require the maintainer’s account. The commercial Open-Meteo key path and authenticated live eBird call were not exercised.

## Reproduce

Use Node.js 20 or newer and Python 3.10 or newer. Run from the repository root.

```sh
python3 -m venv .venv
. .venv/bin/activate
pip install -r requirements-dev.txt
python -m playwright install chromium
npm ci
npm run build
npm test
```

On a minimal Linux image, install Chromium's OS dependencies with Playwright if requested. The build and fixture tests run offline after dependencies are installed. Source records in `fixtures/` have capture times. The eBird sample carries a synthetic marker. Publisher text and data remain subject to their respective source terms.


To run the native stylesheet layout checks after the fixture suite, run `npm run test:framework`. The first run downloads a pinned, checksum-verified stylesheet. To exercise the latest public feeds without modifying fixtures, run `node tools/test.cjs --live`. Live results depend on provider availability.

## Editorial review

Separate authors researched and wrote the two learning decks. An independent reviewer read all 430 questions and answers, spot-checked primary references and rechecked the corrected cards. Each author also spot-checked the other deck (18 cyber cards and 20 AI cards). The 16 daily facts and 16 safety actions received their own source review. Automated checks verify structure and rotation; they do not establish factual accuracy.

## Maintaining the learning decks

Each TSV row contains a topic, a question, an answer, a short publisher label and a specific HTTPS reference. Keep the first twenty card positions stable for migrations from the original release. Append new lessons so existing positions retain their meaning. Check the actual linked passage when changing a claim. Prefer independent review for factual revisions. Build validation rejects incomplete records, duplicate questions and transforms over the TRMNL size limit. Rebuild the ZIPs and numbered card indexes, then run the full test suite before publishing.
