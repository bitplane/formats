---
id: afm-workshop-wsf
name: "AFM Workshop WSF"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["wsf", "csv"]
mime_types: []
platforms: []
developers: ["AFMWorkshop"]
first_released: "<=2011"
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

# AFM Workshop WSF

Pictures from the atomic force microscopes of AFMWorkshop, written as text. The same software writes measurements at single points as CSV files. Those hold curves and no pictures.

## How to recognise it

The file is text and has no signature. After a line with a file name come lines such as `Pixels in X: 256` and `Lines in Y: 256`. The extension is `.wsf`.

The CSV files with curves start with `Force-Distance Curve`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |
| [AtomicJ](https://github.com/pawelHerm/AtomicJ) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [wsffile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/wsffile.c), Gwyddion's reader, in a copy of its source on GitHub
- [AFMWorkshopImageReader.java](https://github.com/pawelHerm/AtomicJ/blob/d0117b206f25a29e0d1c321cac9bcc875bdd8d07/AtomicJ/src/atomicJ/readers/afmworkshop/AFMWorkshopImageReader.java), AtomicJ's reader
- [afmw-spec.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/afmw-spec.c), Gwyddion's reader for the CSV files

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for "AFMWorkshop". The maker's site, afmworkshop.com, did not answer; its support page of 2014 in the web archive offers no program.

## Related formats

- [Asylum Research ARDF](../a/asylum-research-ardf.md): files from another maker's microscopes, with pictures and curves

## Technical specification

From the two readers.

The first line is the name of the file. Then come lines of the form `key: value`, an empty line, and the values as text, row by row.

| Key | Contents |
|---|---|
| `Pixels in X`, `Lines in Y` | width and height |
| `X Range`, `Y Range` | size of the area in micrometres |
| `Display Type` | the channel, such as `Z_DRIVE` |
| `Units` | unit of the values |
| `X Calibration`, `Y Calibration`, `Z Calibration`, `X Offset`, `Y Offset` | settings |

The values of `Z_DRIVE` and `Z_SENSE` are heights in nanometres. The values of `Z_ERR`, `L-R`, `T-B`, `T+B`, `Z_PHASE`, `Z_AMPL` and `Aux ADC` are in millivolts.

**CSV files with curves**: after the first line come keys with values, separated by a tab, such as `File Format:`, `Date:`, `Time:`, `Mode:`, `Point:`, `X, unit` and `Y, unit`. Then follow columns of numbers with commas between them, for the way to the surface and the way back.

## Open questions and notes

The two readers do not agree on the order of the rows. Gwyddion takes the first line of values as the top row, and AtomicJ takes it as the bottom row.

## Sources

- Date: [Gwyddion's news list](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/NEWS), version 2.23 (2011)
- [Gwyddion's list of formats](https://gwyddion.net/documentation/user-guide-en/file-formats.html)
- [wsffile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/wsffile.c)
- [AFMWorkshopImageReader.java](https://github.com/pawelHerm/AtomicJ/blob/d0117b206f25a29e0d1c321cac9bcc875bdd8d07/AtomicJ/src/atomicJ/readers/afmworkshop/AFMWorkshopImageReader.java)
- [afmw-spec.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/afmw-spec.c)
