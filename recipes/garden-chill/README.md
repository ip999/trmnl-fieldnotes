# Garden Chill Watch

Set the air temperature at which you cover sensitive plants. Find the first crossing, hours below the threshold and expected minimum in the next day.

![Full screen](screen.png)

## Install

Import [the ZIP](https://raw.githubusercontent.com/ip999/trmnl-fieldnotes/main/dist/garden-chill.zip) into a private plugin. See the [publishing guide](../../PUBLISHING.md) for review and sync.

- Latitude — default `51.5`
- Longitude — default `-0.12`
- Cover plants at or below (°C) — default `3`

## Listing and data

Use the opening paragraph as the listing description. Refresh every 60 minutes. Source and attribution: [MET Norway](https://api.met.no/weatherapi/locationforecast/2.0/documentation). The recipe runs inside TRMNL Serverless. Time labels use the device owner’s IANA time zone when supplied, otherwise UTC. Source-specific time scales are labelled on screen.
