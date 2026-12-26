---
id: compegps-rmap
name: "CompeGPS raster map (RMAP)"
also_known_as: ["TwoNav map", "CompeGPS RMAP", "RTMAP", "CDEM"]
kinds: ["scientific or geospatial", "document, catalogue or container"]
extensions: ["rmap", "rtmap", "cdem"]
mime_types: []
platforms: ["Windows", "Windows CE", "TwoNav GPS receivers"]
developers: ["CompeGPS"]
first_released: "<=2010"
date_basis: "sourced limit: Mobile Atlas Creator could write the format from version 1.9 preview 2 of 18 December 2010"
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

# CompeGPS raster map (RMAP)

Picture maps for the programs CompeGPS Land, CompeGPS Air and TwoNav. A file keeps the same map at several sizes, each cut into tiles, so that a small device can move and zoom quickly. A `.cdem` file has the same structure but holds heights of the ground.

## How to recognise it

The file begins with the 19 letters `CompeGPSRasterImage`.

## Versions and variants

| Type | What is known |
|---|---|
| 4, 5 | short header, without a kind of data |
| 6 | with a kind of data |
| 7 to 10 | also with a value for protection |

Type 10 with JPEG tiles is the one that free programs write. Some maps that are sold have scrambled tiles. GPXSee opens those files but can't show their pictures.

## What opens it

| Program | What it does |
|---|---|
| [GPXSee](https://github.com/tumic0/GPXSee) (open source) | shows types 4 to 10 with zlib or JPEG tiles |
| [QMapShack](https://github.com/Maproom/qmapshack) (open source) | shows type 10 with JPEG tiles |
| [Mobile Atlas Creator](https://github.com/larroy/mobac) (Java, open source) | writes type 10 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OpenStreetMap wiki: TwoNav RMAP](https://wiki.openstreetmap.org/wiki/TwoNav_RMAP)
- GPXSee, [`rmap.cpp`](https://github.com/tumic0/GPXSee/blob/325ebbb6d4b72737dc813a436a267b7ffa007639/src/map/rmap.cpp)
- QMapShack, [`CMapRMAP.cpp`](https://github.com/Maproom/qmapshack/blob/89cd48205d9d04add2bf8d24e88b5978e8f6ce8e/src/qmapshack/map/CMapRMAP.cpp)
- Mobile Atlas Creator, [`TwoNavRMAP.java`](https://github.com/larroy/mobac/blob/a94c3bc6926e2202122de9c93c5661a2a905c2f7/src/main/java/mobac/program/atlascreators/TwoNavRMAP.java)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [OziExplorer map / OZF](../o/oziexplorer-map-ozf.md), [Quick Chart map (QCT, QC3)](../q/quick-chart-qct.md): other maps with ready-made smaller copies

## Technical specification

All numbers are stored low byte first. They have 4 bytes unless noted.

**Header:**

| Field | Meaning |
|---|---|
| 19 bytes | `CompeGPSRasterImage`, no zero byte |
| type | 4 to 10 |
| kind of data | only if the type is above 5: 2 zlib, 7 JPEG, 9 plain |
| protection | only if the type is above 6: 0 for an open map. With other values more bytes can follow here. |
| width, height | of the whole picture; the height is normally negative |
| bits per pixel | 8, 16 or 24 |
| unknown | 1 |
| tile width, tile height | for example 256 |
| 8 bytes | place of the map text |
| palette size | at most 256 |
| palette | 4 bytes per colour: blue, green, red, unused |
| number of sizes | how many copies of the picture there are |
| 8 bytes each | place of each copy, the largest first |

**Each copy:** width, height (negative), number of tiles across, number of tiles down, then the place of each tile (8 bytes), row by row from the top.

**Each tile** starts with its kind:

| Kind | What follows |
|---|---|
| 2 | width, height (negative), length, then zlib data with one byte per pixel (a number in the palette) |
| 7 | length, then a JPEG file |
| 9 | width, height, length, then plain heights of 2 bytes, in `.cdem` files |

**Map text:** a number (1 in the files of Mobile Atlas Creator), the length, and lines of text that begin with `CompeGPS MAP File`. It has parts between marks such as `<Header>` and `</Header>`. The header names the projection, the kind of coordinates and the datum. In the part `<Calibration>`, lines such as `P0=x,y,A,longitude,latitude` tie points of the picture to places on the earth. With `A` the numbers are degrees, otherwise metres. The same text can also stand in an `.imp` file beside an ordinary picture.

## Open questions and notes

None recorded yet.

## Sources

- [Mobile Atlas Creator: `README.HTM`](https://github.com/larroy/mobac/blob/a94c3bc6926e2202122de9c93c5661a2a905c2f7/README.HTM)
- [Mobile Atlas Creator: `CHANGELOG.txt`](https://github.com/larroy/mobac/blob/a94c3bc6926e2202122de9c93c5661a2a905c2f7/CHANGELOG.txt)
- [OpenStreetMap wiki: TwoNav RMAP](https://wiki.openstreetmap.org/wiki/TwoNav_RMAP)
- [`rmap.cpp`](https://github.com/tumic0/GPXSee/blob/325ebbb6d4b72737dc813a436a267b7ffa007639/src/map/rmap.cpp)
- [`CMapRMAP.cpp`](https://github.com/Maproom/qmapshack/blob/89cd48205d9d04add2bf8d24e88b5978e8f6ce8e/src/qmapshack/map/CMapRMAP.cpp)
- [`TwoNavRMAP.java`](https://github.com/larroy/mobac/blob/a94c3bc6926e2202122de9c93c5661a2a905c2f7/src/main/java/mobac/program/atlascreators/TwoNavRMAP.java)
