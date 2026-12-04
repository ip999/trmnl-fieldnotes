# Dark Sky Window

Find the longest stretch of at least two hours below your cloud limit while the Sun stays at least 12° below the horizon at each hourly boundary. The Moon’s estimated altitude and illumination at the midpoint help you judge the viewing conditions.

![Full screen](screen.png)

## Install

Import [the ZIP](https://raw.githubusercontent.com/ip999/trmnl-fieldnotes/main/dist/dark-sky-window.zip) into a private plugin. See the [publishing guide](../../PUBLISHING.md) for review and sync.

- Latitude — default `51.5`
- Longitude — default `-0.12`
- Maximum hourly cloud cover (%) — default `35`

## Listing and data

Use the opening paragraph as the listing description. Refresh every 60 minutes. Source and attribution: [MET Norway](https://api.met.no/weatherapi/locationforecast/2.0/documentation). The recipe runs inside TRMNL Serverless. Time labels use the device owner’s IANA time zone when supplied, otherwise UTC. Source-specific time scales are labelled on screen.
