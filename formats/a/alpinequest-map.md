---
id: alpinequest-map
name: "AlpineQuest map (AQM)"
also_known_as: ["AQM", "FLATPACK"]
kinds: ["scientific or geospatial", "document, catalogue or container"]
extensions: ["aqm"]
mime_types: []
platforms: ["Android"]
developers: ["Psyberia"]
first_released: "<=2010"
date_basis: "sourced limit: Mobile Atlas Creator could write the format from version 1.8 beta 1 of 24 August 2010"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# AlpineQuest map (AQM)

A map for use without a connection in the Android program AlpineQuest. One file holds small PNG or JPEG pictures (tiles) for one or more zoom levels.

## How to recognise it

The file begins with the letters `FLATPACK1`.

## Versions and variants

The description of the map has a version number. Mobile Atlas Creator writes 2. The website of AlpineQuest also names maps with the ending `.PGD`; no description of those was found.

## What opens it

| Program | What it does |
|---|---|
| [AlpineQuest](https://alpinequest.net/) (Android) | the program the maps are made for |
| [GPXSee](https://github.com/tumic0/GPXSee) (open source) | shows the maps |
| [Mobile Atlas Creator](https://github.com/larroy/mobac) (Java, open source) | writes them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Mobile Atlas Creator, [`AlpineQuestMap.java`](https://github.com/larroy/mobac/blob/a94c3bc6926e2202122de9c93c5661a2a905c2f7/src/main/java/mobac/program/atlascreators/AlpineQuestMap.java) and [`FlatPackCreator.java`](https://github.com/larroy/mobac/blob/a94c3bc6926e2202122de9c93c5661a2a905c2f7/src/main/java/mobac/program/atlascreators/impl/aqm/FlatPackCreator.java)
- GPXSee, [`aqmmap.cpp`](https://github.com/tumic0/GPXSee/blob/325ebbb6d4b72737dc813a436a267b7ffa007639/src/map/aqmmap.cpp)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [MGMaps stored maps (MGM)](../m/mgmaps-stored-maps.md), [NaviComputer map](../n/navicomputer-map-nmap.md): other tile maps for phones

## Technical specification

**Container.** All numbers in the container are decimal text, each ended by a zero byte. After the 9 letters `FLATPACK1` come:

1. the size of the rest of the header, counted from the next item on
2. the number of files
3. for each file its name and its place, each ended by a zero byte

Places count from the end of the header. At each place is the size of the file, again as text with a zero byte, and then the file itself.

**Files.** First come the header and the texts of all zoom levels, then for each level `@LEVEL` and its tiles, and at the very end `#END`:

| Name | Contents |
|---|---|
| `V2HEADER` | text beginning with `[map]`: `id`, `name`, `version`, `date`, `creator`, `software` and other lines |
| `V2LEVEL` | one for each zoom level, text beginning with `[level]` |
| `@LEVEL` | an empty file that starts the tiles of a zoom level |
| `x_y` | one tile, a whole PNG or JPEG file |
| `#END` | an empty file, the last one |

The text of a level has the lines `id` (the zoom level), `xtsize` and `ytsize` (size of a tile), `xtmin`, `xtmax`, `ytmin` and `ytmax` (first and last tile), `projection`, `geoid`, `background`, `imgformat` and some more.

**Numbers of the tiles.** The world is a square of 2^zoom by 2^zoom tiles. `x` counts from the west, beginning with 0. `y` counts from the south: it is 2^zoom minus the row counted from the north, so it runs from 1 to 2^zoom.

GPXSee needs square tiles.

## Open questions and notes

None recorded yet.

## Sources

- [AlpineQuest](https://alpinequest.net/)
- [Mobile Atlas Creator: `CHANGELOG.txt`](https://github.com/larroy/mobac/blob/a94c3bc6926e2202122de9c93c5661a2a905c2f7/CHANGELOG.txt)
- [`AlpineQuestMap.java`](https://github.com/larroy/mobac/blob/a94c3bc6926e2202122de9c93c5661a2a905c2f7/src/main/java/mobac/program/atlascreators/AlpineQuestMap.java)
- [`FlatPackCreator.java`](https://github.com/larroy/mobac/blob/a94c3bc6926e2202122de9c93c5661a2a905c2f7/src/main/java/mobac/program/atlascreators/impl/aqm/FlatPackCreator.java)
- [`aqmmap.cpp`](https://github.com/tumic0/GPXSee/blob/325ebbb6d4b72737dc813a436a267b7ffa007639/src/map/aqmmap.cpp)
- [Page of BlueStacks on AlpineQuest](https://www.bluestacks.com/campaign/psyberia.alpinequest.full/en): the maker, Psyberia
