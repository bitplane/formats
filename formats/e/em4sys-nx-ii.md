---
id: em4sys-nx-ii
name: "EM4SYS NX II"
also_known_as: ["NX II"]
kinds: ["scientific or geospatial"]
extensions: ["bmp"]
mime_types: []
platforms: []
developers: ["EM4SYS"]
first_released: "<=2014"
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

# EM4SYS NX II

Pictures from the NX II scanning probe microscope of EM4SYS. Each file is a normal [BMP](../b/bmp.md) picture for viewing, with the measured heights hidden after its end.

## How to recognise it

The file is a BMP picture with 24 bits. It is longer than its own header says: a block of 243 bytes and 2 × width × height bytes follow the picture.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |
| any program that opens BMP | shows the coloured picture only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [nxiifile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/nxiifile.c), Gwyddion's reader, in a copy of its source on GitHub

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for the maker, and one web search was made. The maker's old address, em4sys.com, no longer answers.

## Related formats

- [BMP](../b/bmp.md): the outer form of the file
- [Benyuan CSM](../b/benyuan-csm.md): other microscope files that start as a BMP picture

## Technical specification

From Gwyddion's source. No second reader was found. The rows of the BMP part are not padded. After it comes a header with little-endian numbers:

| Contents | Type |
|---|---|
| version of the file | 10 characters |
| year, month, day, hour, minute | bytes |
| mode, such as `Normal`, `NONCON`, `LFM` or `TAPPIN` | 6 characters |
| unknown, always 0 so far | 55 bytes |
| width and height in pixels | 2 × 16 bits |
| width and height of the area in micrometres | 2 × 64-bit floating point |
| height range | 64-bit floating point |
| offset in x and y | 2 × 64-bit floating point |
| scan speed, travel time | 2 × 16 bits |
| unknown | 104 bytes |
| parts of the palette | the rest |

Then come the pixels as unsigned 16-bit numbers. Stretch them so that the difference between the largest and the smallest is the height range. The range is in nanometres, or in micrometres for some modes.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Gwyddion's news list](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/NEWS), version 2.39 (2014)
- [Gwyddion's list of formats](https://gwyddion.net/documentation/user-guide-en/file-formats.html)
- [nxiifile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/nxiifile.c)
