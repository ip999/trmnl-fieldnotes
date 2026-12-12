# Satellites in Orbit

How many satellites are active? See the daily count alongside the other payloads and debris CelesTrak lists in Earth orbit. The bar shows how much of the catalogue each group accounts for.

![Full screen](screen.png)

## Install

Import [the ZIP](../../dist/satellites-in-orbit.zip?raw=true) into a private plugin. See the [publishing guide](../../PUBLISHING.md) for review and sync.

Runs immediately with the built-in settings.

## Listing and data

Use the opening paragraph as the listing description. Refresh every 1440 minutes. Source and attribution: [CelesTrak SATCAT](https://celestrak.org/satcat/boxscore.php). The recipe runs inside TRMNL Serverless. Time labels use the device owner’s IANA time zone when supplied, otherwise UTC. Source-specific time scales are labelled on screen.

## What is counted

CelesTrak's **All** row reports worldwide totals. The headline takes the active subset of payloads still in orbit. Other payloads are on-orbit payloads minus active payloads, and debris is the source's on-orbit debris count. The three segments add to the on-orbit total. Decayed objects are excluded. CelesTrak includes operational, partially operational, backup, spare and extended-mission payloads in its active classification. [Boxscore](https://celestrak.org/satcat/boxscore.php) · [Status definitions](https://celestrak.org/satcat/status.php)

The date on screen comes from the source. Each installation requests the public boxscore once per UTC day and retains only the verified totals and date. A failed read shows the last available dated result. A fresh installation with no verified result shows an unavailable message.
