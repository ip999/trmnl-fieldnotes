# Meteor Shower Watch

Find a dark hour near the next meteor shower peak, when its radiant is above your horizon. The Moon’s height and brightness help choose the hour. Enter your observing coordinates or try the London example. Covers 12 selected peaks from December 2026 through December 2027. Check the local cloud forecast before heading out.

![Full screen](screen.png)

## Install

Import [the ZIP](https://raw.githubusercontent.com/ip999/trmnl-fieldnotes/main/dist/meteor-shower-watch.zip) into a private plugin. See the [publishing guide](../../PUBLISHING.md) for review and sync.

- Latitude — default `51.5`
- Longitude — default `-0.12`

## Listing and data

Use the opening paragraph as the listing description. Refresh every 60 minutes. Source and attribution: [IMO · AMS](https://www.imo.net/files/data/calendar/cal2027.pdf). The recipe runs inside TRMNL Serverless. Time labels use the device owner’s IANA time zone when supplied, otherwise UTC. Source-specific time scales are labelled on screen.

## How the hour is chosen

The calendar includes the two December 2026 peaks and ten selected 2027 showers. December 2026 peak nights come from the [American Meteor Society](https://www.amsmeteors.org/calendar/). The International Meteor Organization’s [2026 calendar](https://www.imo.net/files/meteor-shower/cal2026.pdf) and [2027 calendar](https://www.imo.net/files/data/calendar/cal2027.pdf) supply peak dates, radiant coordinates and peak-time estimates where used. Shower activity varies on either side of the listed date. The calendar ends after the December 2027 Ursids.

Enter your observing latitude and longitude. London is the example. Times use your TRMNL time zone. Every calculation runs inside TRMNL, including the Sun and Moon positions from [SunCalc](https://github.com/mourner/suncalc).

The recipe samples one-hour windows at half-hour intervals within a day of the calendar peak, or within twelve hours for the narrow Quadrantid peak. When the calendar gives only a date, the search is centred on noon UTC. At the beginning, middle and end of a candidate hour, it requires the Sun at least 18° below the horizon and the radiant (the apparent origin of the meteors) at least 10° above it. Higher radiants, weaker moonlight and times closer to the listed peak score better. Local clouds, terrain and artificial light still affect what you can see.
