---
id: ape-research-dax
name: "A.P.E. Research DAX and APDT"
also_known_as: ["DAX", "APDT"]
kinds: ["scientific or geospatial"]
extensions: ["dax", "apdt"]
mime_types: []
platforms: []
developers: ["A.P.E. Research"]
first_released: "<=2013"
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

# A.P.E. Research DAX and APDT

Measurements from the scanning probe microscopes of A.P.E. Research. A file is a ZIP archive with a description in XML and one file of numbers for each channel. DAX and APDT files are read in the same way.

## How to recognise it

A ZIP archive, so the file starts with `PK`. It holds a file named `scan.xml`. The extensions are `.dax` and `.apdt`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [apedaxfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/apedaxfile.c), Gwyddion's reader, in a copy of its source on GitHub

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for A.P.E. Research. The maker's site, aperesearch.com, is a shop today, and no software was seen there. Its front page of 2013 in the web archive has no links that work.

## Related formats

- [A.P.E. Research DAT](../a/ape-research-dat.md): the maker's older files

## Technical specification

From Gwyddion's source. No second reader was found.

`scan.xml` has the root `Scan` with two parts:

| Element | Contents |
|---|---|
| `Header/FileVersion`, `Header/Date` | version and date |
| `Header/ScanSize/XRes`, `YRes` | width and height in pixels |
| `Header/ScanSize/X`, `Y` | size of the area in nanometres |
| `Header/SpmMode` | `SNOM`, `AFM_NC`, `AFM_C`, `STM` or `PHASE_AFM` |
| `Channels/Channel` | one for each picture |

Each `Channel` has a `Label`, the unit of the data (`DataUnit`), the name of the file with the numbers (`BINFile`), a factor (`ConversionFactor`) and the unit before the conversion (`AcquiredUnit`).

The file with the numbers has no header. It holds width × height little-endian floating point numbers of 64 bits, row after row.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Gwyddion's news list](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/NEWS), version 2.31 (2013)
- [Gwyddion's list of formats](https://gwyddion.net/documentation/user-guide-en/file-formats.html)
- [apedaxfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/apedaxfile.c)
