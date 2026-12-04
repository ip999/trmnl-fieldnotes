# River Trace

Choose a named English river gauge or enter an Environment Agency level measure. Compare the latest observation with its recent change and the usual range published for the matching stage datum, where available. The range describes local observations and supplies no flood warning.

![Full screen](screen.png)

## Install

Import [the ZIP](https://raw.githubusercontent.com/ip999/trmnl-fieldnotes/main/dist/river-trace.zip) into a private plugin. See the [publishing guide](../../PUBLISHING.md) for review and sync.

- Gauge — default `custom`
- Custom EA level measure ID — default `3400TH-level-stage-i-15_min-mASD`
- Gauge name on screen — optional

## Listing and data

Use the opening paragraph as the listing description. Refresh every 30 minutes. Source and attribution: [Environment Agency](https://environment.data.gov.uk/flood-monitoring/doc/reference). The recipe runs inside TRMNL Serverless. Time labels use the device owner’s IANA time zone when supplied, otherwise UTC. Source-specific time scales are labelled on screen.
