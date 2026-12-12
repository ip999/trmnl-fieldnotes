# Asteroid Census

How many near-Earth asteroids have astronomers found? Follow the cumulative count since 2000 or zoom in on the last ten years. A second line picks out those estimated to be at least about 140 metres across. The figures come from NASA’s Center for Near Earth Object Studies.

![Full screen](screen.png)

## Install

Import [the ZIP](../../dist/asteroid-census.zip?raw=true) into a private plugin. See the [publishing guide](../../PUBLISHING.md) for review and sync.

- Chart history — default `2000`

## Listing and data

Use the opening paragraph as the listing description. Refresh every 1440 minutes. Source and attribution: [NASA/JPL CNEOS](https://cneos.jpl.nasa.gov/stats/totals.html). The recipe runs inside TRMNL Serverless. Time labels use the device owner’s IANA time zone when supplied, otherwise UTC. Source-specific time scales are labelled on screen.

## Reading the census

The solid line counts all known near-Earth asteroids. The dashed line counts the subset estimated to be about 140 metres or larger. Each line uses the latest observation available at the start of each quarter, plus the first and last dates on the chart. The date shown is the most recent discovery in the source series. For the year-over-year change, the comparison date is the last published observation on or before the anniversary. CNEOS estimates sizes from brightness when a measured diameter is unavailable. Data come from the [CNEOS cumulative discovery series](https://cneos.jpl.nasa.gov/stats/nea_vs_time.json), with discovery records from the Minor Planet Center.
