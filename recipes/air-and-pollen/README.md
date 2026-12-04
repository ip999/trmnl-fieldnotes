# Air and Pollen Ledger

See which available pollutant scores highest on the European AQI alongside grass, birch and alder pollen. Coverage varies by location. For commercial use, choose Commercial customer and supply an Open-Meteo key with Air Quality access. Keyless access is for personal non-commercial use.

![Full screen](screen.png)

## Install

Import [the ZIP](https://raw.githubusercontent.com/ip999/trmnl-fieldnotes/main/dist/air-and-pollen.zip) into a private plugin. See the [publishing guide](../../PUBLISHING.md) for review and sync.

- Latitude — default `51.5`
- Longitude — default `-0.12`
- Provider access — default `personal`
- Commercial Open-Meteo key — optional

## Listing and data

Use the opening paragraph as the listing description. Refresh every 60 minutes. Source and attribution: [Open-Meteo · CAMS ENSEMBLE](https://open-meteo.com/en/docs/air-quality-api). The recipe runs inside TRMNL Serverless. Time labels use the device owner’s IANA time zone when supplied, otherwise UTC. Source-specific time scales are labelled on screen.
