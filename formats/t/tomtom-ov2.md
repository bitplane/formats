---
id: tomtom-ov2
name: "TomTom points of interest (OV2)"
also_known_as: ["TomTom POI overlay"]
kinds: ["scientific or geospatial"]
extensions: ["ov2"]
mime_types: []
platforms: ["TomTom", "Windows CE"]
developers: ["TomTom"]
first_released: ""
date_basis: "no source"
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

# TomTom points of interest (OV2)

A list of places, such as petrol stations or speed cameras, that a TomTom navigator shows as small icons on its map. A 22 × 22 picture (`.bmp`) with the same name gives the icon.

## How to recognise it

No mark at the start. The file is a chain of records. The first byte is the type of the first record, mostly 1 or 2, and the 4 bytes after it are its length, low byte first. Adding up the lengths must lead to the end of the file.

## Versions and variants

| Type | Record |
|---|---|
| 0 | deleted |
| 1 | area that holds the records after it, so that a reader can jump over them |
| 2 | place |
| 3 | place with more data |

## What opens it

| Program | What it does |
|---|---|
| TomTom navigators | show the places |
| RouteConverter (Java, open source) | reads and writes the files |

## Documentation

- [OV2 file format](https://gordthompson.github.io/ov2optimizer/ov2FileFormat.html) by Gord Thompson
- [TomTom OV2](https://www.routeconverter.com/formats/tomtom-ov2/), RouteConverter: TomTom has not published a formal description

## Samples

None recorded yet.

## Original software

- [MyTomTom 3.1.0.530](https://archive.org/details/content11-tomtom-72), for Windows: the program that keeps a device up to date

It was not opened for this page.

## Related formats

- [GPS Exchange Format](../g/gpx.md): open format for places and tracks
- [Garmin MapSource GDB and MPS](../g/garmin-mapsource.md): files of a rival maker

## Technical specification

Coordinates are whole numbers: degrees × 100,000, 32-bit with sign, low byte first.

Type 2, place:

| Size | Content |
|---|---|
| 1 byte | 2 |
| 4 bytes | length of the whole record |
| 4 bytes | longitude |
| 4 bytes | latitude |
| the rest | name, ended by a zero byte |

Type 1, area, is 21 bytes long:

| Size | Content |
|---|---|
| 1 byte | 1 |
| 4 bytes | length of the area with all its records |
| 2 × 4 bytes | longitude and latitude of the north-east corner |
| 2 × 4 bytes | longitude and latitude of the south-west corner |

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [OV2 file format](https://gordthompson.github.io/ov2optimizer/ov2FileFormat.html)
- [TomTom OV2](https://www.routeconverter.com/formats/tomtom-ov2/)
