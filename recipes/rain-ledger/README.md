# Rain Gauge Ledger

Total the last day of reported quarter-hour rain measurements at one English gauge. Coverage and wet-interval counts distinguish a dry day from gaps in recording.

![Full screen](screen.png)

## Install

Import [the ZIP](https://raw.githubusercontent.com/ip999/trmnl-fieldnotes/main/dist/rain-ledger.zip) into a private plugin. See the [publishing guide](../../PUBLISHING.md) for review and sync.

- EA quarter-hour rainfall measure ID — default `E7050-rainfall-tipping_bucket_raingauge-t-15_min-mm`
- Gauge name on screen — optional

## Listing and data

Use the opening paragraph as the listing description. Refresh every 60 minutes. Source and attribution: [Environment Agency](https://environment.data.gov.uk/flood-monitoring/doc/rainfall). The recipe runs inside TRMNL Serverless. Time labels use the device owner’s IANA time zone when supplied, otherwise UTC. Source-specific time scales are labelled on screen.
