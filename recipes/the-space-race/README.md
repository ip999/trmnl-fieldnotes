# The Space Race

Is the world launching more rockets than it did last year? Follow orbital launch attempts from January to the latest complete day in the catalogue. The two lines compare the same stretch of each year.

![Full screen](screen.png)

## Install

Import [the ZIP](../../dist/the-space-race.zip?raw=true) into a private plugin. See the [publishing guide](../../PUBLISHING.md) for review and sync.

Runs immediately with the built-in settings.

## Listing and data

Use the opening paragraph as the listing description. Refresh every 1440 minutes. Source and attribution: [J. McDowell · GCAT · CC BY 4.0](https://planet4589.org/space/gcat/). The recipe runs inside TRMNL Serverless. Time labels use the device owner’s IANA time zone when supplied, otherwise UTC. Source-specific time scales are labelled on screen.

## Reading the chart

Both lines start at zero on 1 January. Points show cumulative attempts at month end and at the latest comparison date.

The recipe requests the most recent 500 kB of Jonathan McDowell’s [GCAT launch catalogue](https://planet4589.org/space/gcat/), once per daily refresh. Counts include successful, failed, partial and unconfirmed orbital or deep-space flights after liftoff. A rocket exploding on its pad is excluded. The comparison stops at the last complete UTC day before the catalogue update. In a leap year, 29 February is compared with 28 February in the preceding year.

Data from J. McDowell, planet4589.org. The chart aggregates GCAT data under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
