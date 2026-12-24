---
id: tomtom-sat
name: "TomTom raster map (SAT)"
also_known_as: ["TomTom Raster"]
kinds: ["scientific or geospatial"]
extensions: ["sat"]
mime_types: []
platforms: ["TomTom navigation devices"]
developers: ["TomTom"]
first_released: "<=2012"
date_basis: "sourced limit: Mobile Atlas Creator could write the format from version 1.9.6 of 2 April 2012"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "a second description"]
---

# TomTom raster map (SAT)

A short text file that lays a picture, such as an aerial photograph, over the map of a TomTom navigation device. The picture itself is an ordinary file beside it.

## How to recognise it

A text file of nine lines. The first is the name of a picture file and the others are numbers.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Mobile Atlas Creator](https://github.com/larroy/mobac) (Java, open source) | writes the text file and the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Mobile Atlas Creator, [`TomTomRaster.java`](https://github.com/larroy/mobac/blob/a94c3bc6926e2202122de9c93c5661a2a905c2f7/src/main/java/mobac/program/atlascreators/TomTomRaster.java)

A search of the web found no description by TomTom.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [JPEG](../j/jpeg.md) and [PNG](../p/png.md): the pictures that go with it

## Technical specification

| Line | Meaning |
|---|---|
| 1 | name of the picture file |
| 2, 3 | longitude and latitude of the top left corner |
| 4, 5 | longitude and latitude of the bottom right corner |
| 6 | lowest zoom level at which the picture is shown, at least 0 |
| 7 | highest zoom level, at most 65535 |
| 8 | width of the picture in pixels |
| 9 | height of the picture in pixels |

Mobile Atlas Creator writes the coordinates in degrees with six decimal places. It gives both files the same name with different endings. Its pictures have at most 2,048 pixels on a side; whether that is a limit of the devices isn't said.

## Open questions and notes

None recorded yet.

## Sources

- [Mobile Atlas Creator: `CHANGELOG.txt`](https://github.com/larroy/mobac/blob/a94c3bc6926e2202122de9c93c5661a2a905c2f7/CHANGELOG.txt)
- [`TomTomRaster.java`](https://github.com/larroy/mobac/blob/a94c3bc6926e2202122de9c93c5661a2a905c2f7/src/main/java/mobac/program/atlascreators/TomTomRaster.java)
