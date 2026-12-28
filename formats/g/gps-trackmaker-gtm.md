---
id: gps-trackmaker-gtm
name: "GPS TrackMaker file (GTM)"
also_known_as: ["GPS TrackMaker map"]
kinds: ["scientific or geospatial"]
extensions: ["gtm"]
mime_types: []
platforms: ["Windows"]
developers: ["GPS TrackMaker"]
first_released: "<=2005"
date_basis: "sourced limit: copyright in the reader of [GPSBabel](https://github.com/GPSBabel/gpsbabel/blob/6b0822b81ac054c1b7792e8adbcb955d93baa662/gtm.cc)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "date", "specification"]
---

# GPS TrackMaker file (GTM)

Waypoints, tracks and routes from GPS receivers, saved by the program GPS TrackMaker. A file can also hold pictures of maps that lie under them.

## How to recognise it

| At | Bytes |
|---|---|
| 0 | `D3 00`: version 211, 16-bit, low byte first |
| 2 | the text `TrackMaker` |

A file that starts with the 16-bit number −29921 (`1F 8B`, the mark of gzip) is a compressed one.

## Versions and variants

Version 211 is the one described. A compressed file has the same content inside.

## What opens it

| Program | What it does |
|---|---|
| GPS TrackMaker (Windows, closed; there is a free version) | the original program |
| GPSBabel | reads and writes waypoints, tracks and routes, but not compressed files |
| GDAL, older versions | read and wrote waypoints and tracks; the driver has been taken out |

## Documentation

- [gtm.cc](https://github.com/GPSBabel/gpsbabel/blob/6b0822b81ac054c1b7792e8adbcb955d93baa662/gtm.cc), reader and writer of GPSBabel by Gustavo Niemeyer
- [GTM driver of GDAL](https://github.com/OSGeo/gdal-extra-drivers/blob/ffe0c44714a491eb90ba82d8df74f621ac6003e7/not_integrated_in_build/gtm/gtm.rst)
- [GPS TrackMaker](https://www.trackmaker.com/)

## Samples

None recorded yet.

## Original software

- [GPS TrackMaker](https://www.trackmaker.com/)

## Related formats

- [GPS Exchange Format](../g/gpx.md): the open format for the same data
- [GTViewer](../g/gtviewer.md) uses `.gtm` for something else

## Technical specification

After the name comes a header with the counts of waypoints, tracks, routes, pictures and track styles. The data follows in the same order. The code of GPSBabel lists the fields one by one.

## Open questions and notes

- GPSBabel names a description by the maker, `GTM211_format.pdf`. That address now leads to a page with manuals.

## Sources

- [gtm.cc](https://github.com/GPSBabel/gpsbabel/blob/6b0822b81ac054c1b7792e8adbcb955d93baa662/gtm.cc)
- [GTM driver of GDAL](https://github.com/OSGeo/gdal-extra-drivers/blob/ffe0c44714a491eb90ba82d8df74f621ac6003e7/not_integrated_in_build/gtm/gtm.rst)
- [GPS TrackMaker](https://www.trackmaker.com/)
