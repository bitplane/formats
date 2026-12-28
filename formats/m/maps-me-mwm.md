---
id: maps-me-mwm
name: "Maps.me and Organic Maps map (MWM)"
also_known_as: ["MapsWithMe map"]
kinds: ["scientific or geospatial", "vector"]
extensions: ["mwm"]
mime_types: []
platforms: ["Android", "iOS", "Linux", "macOS"]
developers: ["MapsWithMe", "Organic Maps"]
first_released: "2011"
date_basis: "sourced: [mwm_version.hpp](https://github.com/organicmaps/organicmaps/blob/fba70c52b5b07f5d930d4b19555fa45b95be201f/libs/platform/mwm_version.hpp): version 1 of the format, April 2011"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Maps.me and Organic Maps map (MWM)

A map of a country or region for the phone apps Maps.me and Organic Maps, which work without a network. It is made from OpenStreetMap.

## How to recognise it

No fixed bytes at the start are known. The file is a container of named sections. Their names, such as `features`, `geom`, `header` and `version`, stand as text in the file.

## Versions and variants

| Version | Date |
|---|---|
| 1 | April 2011 |
| 2 | November 2011 |
| 3 | March 2013 |
| 4 | April 2015 |
| 5 | July 2015 |
| 6 | October 2015 |
| 7 | November 2015 |
| 8 | February 2016 |
| 9 | April 2017 |
| 10 | April 2020 |
| 11 | September 2020 |

## What opens it

| Program | What it does |
|---|---|
| Organic Maps (Android, iOS, open source) | shows the maps; began in 2021 from the code of Maps.me |
| Maps.me (Android, iOS) | the original program |

## Documentation

- [mwm_version.hpp](https://github.com/organicmaps/organicmaps/blob/fba70c52b5b07f5d930d4b19555fa45b95be201f/libs/platform/mwm_version.hpp): the versions with their dates
- [defines.hpp](https://github.com/organicmaps/organicmaps/blob/fba70c52b5b07f5d930d4b19555fa45b95be201f/defines.hpp): names of the sections
- [files_container.hpp](https://github.com/organicmaps/organicmaps/blob/fba70c52b5b07f5d930d4b19555fa45b95be201f/libs/coding/files_container.hpp): the container
- [Organic Maps on Wikipedia](https://en.wikipedia.org/wiki/Organic_Maps)

## Samples

None recorded yet.

## Original software

- [Maps.me 4.2.2](https://archive.org/details/maps.me-4.2.2-preinstall), February 2015, for Android
- [Maps.me 4.0.1](https://archive.org/details/maps.me_4.0.1_ios_5.0), for iOS
- [Site of Organic Maps](https://organicmaps.app/), the present program for Android and iOS

None of them was opened for this page.

## Related formats

- [OpenStreetMap PBF](../o/openstreetmap-pbf.md): the source data
- [OsmAnd map (OBF)](../o/osmand-obf.md): maps of a rival app

## Technical specification

Some of the sections:

| Section | Content |
|---|---|
| `header`, `version` | general data |
| `features`, `geom`, `trg` | things on the map, their lines and their triangles |
| `idx`, `sdx` | index of places and search index |
| `addr` | addresses |
| `meta` | more data about places |
| `altitudes` | heights along roads |
| `routing`, `cross_mwm` | finding a route, also into the next map |

## Open questions and notes

None recorded yet.

## Sources

- [mwm_version.hpp](https://github.com/organicmaps/organicmaps/blob/fba70c52b5b07f5d930d4b19555fa45b95be201f/libs/platform/mwm_version.hpp)
- [defines.hpp](https://github.com/organicmaps/organicmaps/blob/fba70c52b5b07f5d930d4b19555fa45b95be201f/defines.hpp)
- [files_container.hpp](https://github.com/organicmaps/organicmaps/blob/fba70c52b5b07f5d930d4b19555fa45b95be201f/libs/coding/files_container.hpp)
- [Organic Maps on Wikipedia](https://en.wikipedia.org/wiki/Organic_Maps)
