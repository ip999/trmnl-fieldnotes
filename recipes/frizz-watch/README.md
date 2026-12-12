# Frizz Watch

Check the dew point before you do your hair. Frizz Watch gives you a low, moderate or high estimate now, plus the peak for each eight-hour stretch ahead. Set the sensitivity to match how your hair usually responds. Weather data comes from MET Norway.

![Full screen](screen.png)

## Install

Import [the ZIP](https://raw.githubusercontent.com/ip999/trmnl-fieldnotes/main/dist/frizz-watch.zip) into a private plugin. See the [publishing guide](../../PUBLISHING.md) for review and sync.

- Latitude — default `51.5`
- Longitude — default `-0.12`
- Personal sensitivity — default `standard`

## Listing and data

Use the opening paragraph as the listing description. Refresh every 60 minutes. Source and attribution: [MET Norway](https://api.met.no/weatherapi/locationforecast/2.0/documentation). The recipe runs inside TRMNL Serverless. Time labels use the device owner’s IANA time zone when supplied, otherwise UTC. Source-specific time scales are labelled on screen.
