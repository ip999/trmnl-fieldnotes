# Dark Sky Window

Look for a stretch of at least two dark hours in the next 24. Set how much cloud you’ll tolerate. If the MET Norway forecast has a window, the screen shows the longest one, along with the Moon’s height and how much of its face is lit.

![Full screen](screen.png)

## Install

Import [the ZIP](https://raw.githubusercontent.com/ip999/trmnl-fieldnotes/main/dist/dark-sky-window.zip) into a private plugin. See the [publishing guide](../../PUBLISHING.md) for review and sync.

- Latitude — default `51.5`
- Longitude — default `-0.12`
- Maximum hourly cloud cover (%) — default `35`

## Listing and data

Use the opening paragraph as the listing description. Refresh every 60 minutes. Source and attribution: [MET Norway](https://api.met.no/weatherapi/locationforecast/2.0/documentation). The recipe runs inside TRMNL Serverless. Time labels use the device owner’s IANA time zone when supplied, otherwise UTC. Source-specific time scales are labelled on screen.
