# Verification

The December 2026 build passed the following local checks.

- **29 independent import ZIPs.** The tests reopen every archive, enforce the flat file list and size limit, compare every byte with its recipe source and read its settings.
- **464 browser layout checks.** Each recipe’s transformed data is passed through its actual Liquid views. Chromium measures the headline, caption and footer in four slots, two orientations and two screen models. OG uses 800 × 480. X uses its 1040 × 780 logical CSS geometry, corresponding to 1872 × 1404 physical pixels. [Official model definitions](https://trmnl.com/api/models)
- **848 distinct cards.** All 220 AI facts, 210 security facts, 210 curiosities and 208 safety actions are rendered in both small OG quadrant orientations. Tests replay three full shuffled cycles per deck, stable same-day refreshes, multi-day gaps, local midnight, published order and upgrades from previous releases. No card repeats within a shuffled pass or at a pass boundary. Each card is checked against its source row.
- **464 additional framework checks.** The same four views run inside the official TRMNL Framework 3.4.7 stylesheet across OG and X in landscape and portrait. A separate fixture exercises an unusually long publisher headline. [Framework releases](https://trmnl.com/framework/releases/)
- **Data and calculations.** 23 network-backed recipes were exercised against live public sources. Tests replay those captures offline. eBird has a separate illustrative fixture and a missing-key test. The other five recipes are the four card decks and the locally calculated lunar recipe. Additional assertions cover missing pollen versus zero, zero earthquakes, no close approaches, a holiday today, exchange arithmetic, gapped grid forecasts, a zero river reading and an empty sightings list.
- **Failure behaviour.** Simulated fetch failures check the no-reading state. Weather tests replay a cached forecast and verify its saved-state size. News fixtures preserve the markup needed to rerun the source parsers. Local screenshots are 800 × 480 Chromium captures of the corresponding full Liquid render.

The 4 December rework added twelve targeted regression tests covering sensitivity changes, isolated dark hours, lunar-distance conversions, quarter-hour X-ray bins, missing grid history, EA measure shapes and datums, currency rounding, AQI ties and customer routing, linked anniversaries and the three revised newsroom parsers. All twelve revised recipes were exercised against live public sources. All four River Trace presets returned live readings and their station-specific ranges when tested individually. The browser also checks long research headlines alongside their publisher excerpts. The AISI QR code decoded to the original publication URL from the full OG preview.

The public-source smoke check was repeated during the polish pass. All 23 public data integrations returned usable readings during the critical review. River Trace required a second attempt.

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

The original 430 learning records received independent editorial review and targeted primary-source checks before being rewritten for one-glance reading. A further proofreading pass checked all 210 rewritten cyber headlines against their explanations. Separate authors expanded the two daily decks. An independent reviewer read all 210 curiosity cards and all 208 safety actions, checked selected primary references and rechecked the authors’ corrections. Fact and safety decks use 143 and 130 distinct citation URLs respectively. Automated tests establish rendering and rotation behaviour; factual review requires reading the sources.

## Maintaining the card decks

Each TSV row contains a topic, a standalone headline, an explanation or action, a short publisher label and a specific HTTPS reference. Keep published card numbers stable for existing installs and citation lookup. Append new lessons so existing positions retain their meaning. Check the actual linked passage when changing a claim. Prefer independent review for factual revisions. Build validation rejects incomplete records, duplicate questions and transforms over the TRMNL size limit. Rebuild the ZIPs and numbered card indexes, then run the full test suite before publishing.
