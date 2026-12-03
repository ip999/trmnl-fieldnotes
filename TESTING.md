# Verification

The 3 December 2026 build passed the following local checks.

- **29 independent import ZIPs.** The tests reopen every archive, enforce the flat file list and size limit, compare every byte with its recipe source and read its settings.
- **464 browser layout checks.** Each recipe’s transformed data is passed through its actual Liquid views. Chromium measures the headline, caption and footer in four slots, two orientations and two screen models. OG uses 800 × 480. X uses its 1040 × 780 logical CSS geometry, corresponding to 1872 × 1404 physical pixels. [Official model definitions](https://trmnl.com/api/models)
- **72 distinct cards.** Both 20-card learning decks and both 16-card daily decks are checked for rotation and displayed in the two smallest OG quadrant orientations. Learning tests cover local reveal hour, an earlier timezone, review days and saved installation dates.
- **Data and calculations.** 23 network-backed recipes were exercised against live public sources. Tests replay those captures offline. eBird has a separate illustrative fixture and a missing-key test. The other five recipes are the four card decks and the locally calculated lunar recipe. Additional assertions cover missing pollen versus zero, zero earthquakes, no close approaches, a holiday today, exchange arithmetic, gapped grid forecasts, a zero river reading and an empty sightings list.
- **Failure behaviour.** Simulated fetch failures check the no-reading state. Weather tests replay a cached forecast and verify its saved-state size. News fixtures preserve the markup needed to rerun the source parsers. Local screenshots are 800 × 480 Chromium captures of the corresponding full Liquid render.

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
