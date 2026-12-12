# Next Tide Turn

Read the next predicted high or low at a US station and compare the following three turns. Heights are in metres relative to mean lower low water.

![Full screen](screen.png)

## Install

Import [the ZIP](../../dist/tide-turn.zip?raw=true) into a private plugin. See the [publishing guide](../../PUBLISHING.md) for review and sync.

- NOAA tide station ID — default `8518750`

## Listing and data

Use the opening paragraph as the listing description. Refresh every 60 minutes. Source and attribution: [NOAA CO-OPS](https://api.tidesandcurrents.noaa.gov/api/prod/). The recipe runs inside TRMNL Serverless. Time labels use the device owner’s IANA time zone when supplied, otherwise UTC. Source-specific time scales are labelled on screen.
