---
id: nanoeducator
name: "Nanoeducator"
also_known_as: ["NT-MDT Nanoeducator"]
kinds: ["scientific or geospatial"]
extensions: ["mspm", "spm", "stm"]
mime_types: []
platforms: []
developers: []
first_released: "<=2009"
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

# Nanoeducator

Pictures and curves from Nanoeducator, a small scanning probe microscope for teaching.

## How to recognise it

The file starts with one byte 19 (hexadecimal) and the text `(C) STM Data File System`. The extensions are `.mspm`, `.spm` and `.stm`; other formats use the last two as well.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads files of version 11 and later |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [nanoeducator.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/nanoeducator.c), Gwyddion's reader, in a copy of its source on GitHub

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched on 28 December 2026 for the name. The site of the maker NT-MDT, ntmdt-si.com, refuses automatic readers and was not read.

## Related formats

- [NT-MDT data (MDT)](../n/nt-mdt.md): the format of the larger microscopes by NT-MDT

## Technical specification

From Gwyddion's source. No second reader was found. Numbers are little-endian. Decimal numbers are 32-bit floating point.

**First header**, after the 30 bytes of the signature:

| Offset | Size | Contents |
|---|---|---|
| 30 | 2 | version |
| 32 | 2 | flags |
| 34 | 2 | number of records |
| 36, 37 | 1 each | not known |
| 38 | 2 | size of the header |
| 40 | 4 | place of the second header |
| 44 | 8 | main picture: height (2 bytes), width (2), place in the file (4) |
| 52 | 8 | second picture, in the same form |
| 60 | 8 | points where curves were measured, in the same form |
| 68, 76 | 8 each | two sets of curves, in the same form |

**Second header**: date and time as six 16-bit numbers, names of the material and the scanner, then the settings. The most useful are the kind of the second picture, the distance between points in nanometres, and three factors for the height.

| Kind of second picture | |
|---|---|
| 0 | height |
| 1 | work force |
| 2 | way back |
| 3 | phase |
| 4 | not known, named `UAM` in the source |
| 5 | curves |
| 6 | lithography |
| 7 | tunnel current |
| 8, 10 | fast scan, and its phase |
| 9 | error signal |
| 11, 12 | training and correction of the scanner |

**Pixels**: signed 16-bit numbers, bottom row first. The height in nanometres is value × movement in z × gain in z × millivolts per step / 1000. In version 11 the factor is 1.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Gwyddion's news list](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/NEWS)
- [nanoeducator.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/nanoeducator.c)
