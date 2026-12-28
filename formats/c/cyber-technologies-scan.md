---
id: cyber-technologies-scan
name: "Cyber Technologies SCAN and SCNX"
also_known_as: ["SCAN", "SCNX"]
kinds: ["scientific or geospatial"]
extensions: ["scan", "scnx"]
mime_types: []
platforms: []
developers: ["Cyber Technologies"]
first_released: "<=2024"
date_basis: "sourced limit: Gwyddion's news list, which says when the reader was added"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software", "documentation"]
---

# Cyber Technologies SCAN and SCNX

Height maps from the surface scanners of Cyber Technologies. The older SCAN files are XML texts with the heights inside. SCNX files are ZIP archives, built like the files of newer office programs.

## How to recognise it

| Kind | Mark |
|---|---|
| SCAN | XML text with the element `<scandocument version=` near its start |
| SCNX | ZIP archive with `[Content_Types].xml` and `scan/document.xml` |

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads SCAN |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [scanfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/scanfile.c), Gwyddion's reader for SCAN, in a copy of its source on GitHub
- [scnxfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/scnxfile.c), an unfinished reader for SCNX

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for the maker, without a result. The [maker's site](https://www.cybertechnologies.com/en/products/software/) describes its programs, among them AScan, but no free download was seen there.

## Related formats

None known.

## Technical specification

From Gwyddion's source. No second reader was found.

**SCAN**: these elements are in `scandocument/scanfile`:

| Element | Contents |
|---|---|
| `header/raster/rows` | number of points in x |
| `header/raster/columns` | number of points in y |
| `header/raster/width`, `height` | size of the area in millimetres. The height belongs to x |
| `datapoints` | the heights, as base64 of 32-bit little-endian floating point numbers |

The heights are in millimetres. A value that is not a number (NaN) marks a point without a measurement.

**SCNX**: the archive holds `scan/document.xml`, one file `scan/data/scaninfoN.xml` for each scan, with the distance of the points in millimetres, and one file `media/scandataN.bin` with the heights. The binary file starts with a 16-bit mark, an unknown 32-bit number and the sizes in x, y and z, where z is 1. Its header has 80 bytes in all. The heights are 64-bit little-endian floating point numbers.

## Open questions and notes

The heights in SCNX files are not understood. Gwyddion's reader takes them as 64-bit floating point numbers, but its author notes that the length of the file does not fit this.

## Sources

- Date: [Gwyddion's news list](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/NEWS), version 2.66 (2024)
- [Gwyddion's list of formats](https://gwyddion.net/documentation/user-guide-en/file-formats.html)
- [scanfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/scanfile.c)
- [scnxfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/scnxfile.c)
