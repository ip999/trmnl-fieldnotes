# Air and Pollen Ledger

Read the European AQI band beside grass, birch and alder concentrations. Pollen coverage varies by region. Missing forecasts are marked separately from zero counts.

![Full screen](screen.png)

## Install

Import [the ZIP](https://raw.githubusercontent.com/ip999/trmnl-fieldnotes/main/dist/air-and-pollen.zip) into a private plugin. See the [publishing guide](../../PUBLISHING.md) for review and sync.

- Latitude — default `51.5`
- Longitude — default `-0.12`
- Commercial Open-Meteo key — optional

## Listing and data

Use the opening paragraph as the listing description. Refresh every 60 minutes. Source and attribution: [Open-Meteo · CAMS ENSEMBLE](https://open-meteo.com/en/docs/air-quality-api). The recipe runs inside TRMNL Serverless. Time labels use the device owner’s IANA time zone when supplied, otherwise UTC. Source-specific time scales are labelled on screen.
