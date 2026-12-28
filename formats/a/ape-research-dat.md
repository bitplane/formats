---
id: ape-research-dat
name: "A.P.E. Research DAT"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["dat"]
mime_types: []
platforms: []
developers: ["A.P.E. Research"]
first_released: "<=2009"
date_basis: "sourced limit: Gwyddion's news list, which speaks of better support for these files"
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

# A.P.E. Research DAT

Measurements from the scanning probe microscopes of A.P.E. Research, which include near-field optical, atomic force and tunnelling microscopes. A file holds up to 12 square pictures of the same area. The later software writes [DAX files](../a/ape-research-dax.md).

## How to recognise it

There is no real signature. Byte 0 is the version, 1 or 2, byte 1 is the mode, 0 to 4, and the next two bytes are `07 00`. Newer files of version 2 have the letters `APERES` at offset 234. The extension is `.dat`.

## Versions and variants

| Version | Difference |
|---|---|
| 1 | two settings of the light detector are whole numbers |
| 2 | they are floating point numbers |
| 2.1 to 2.4 | each adds fields at the end of the header |

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [apefile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/apefile.c), Gwyddion's reader, in a copy of its source on GitHub

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for A.P.E. Research. The maker's site, aperesearch.com, is a shop today, and no software was seen there. Its front page of 2013 in the web archive has no links that work.

## Related formats

- [A.P.E. Research DAX and APDT](../a/ape-research-dax.md): what the maker's later software writes

## Technical specification

From Gwyddion's source. No second reader was found. Numbers are little-endian, and "float" means 32 bits.

| Contents | Type |
|---|---|
| version | byte |
| mode: 0 near-field optical, 1 atomic force without contact, 2 with contact, 3 tunnelling, 4 phase | byte |
| 7, which means "date" in Visual Basic | 16 bits |
| date and time, as days | 64-bit float |
| largest range in x and y | 2 floats |
| offset in x and y | 2 × 32 bits |
| size: the picture is 16 shifted left by this number | 16 bits |
| delay of the measurement, delay of the raster, distance of the tip, reference voltage | 4 floats |
| two voltages of the light detector | 16 bits each in version 1, floats in version 2 |
| remark | 120 characters |
| piezo factors in x, y and z | 3 × 32 bits |
| gain of the high voltage | float |
| frequency of the tip | 64-bit float |
| rotation, slope in x and y | 3 floats |
| numbers of averaged values for height, light and error | 3 × 16 bits |
| channels, one bit each | 32 bits |
| range in x and y | 2 floats |
| second part of the version number | 16 bits |

Then follow the fields of the later versions: a gain for z (float, from 2.1), four settings of 64 bits (from 2.2), a flag (16 bits, from 2.3) and the state of the high voltage (2 × 16 bits, from 2.4).

The channel bits 0 to 11 stand for height, height backwards, light or input 1, the same backwards, error, error backwards, light 2 or input 2, the same backwards, lateral force or auxiliary input 1, Z-Z0, and two more backwards.

**Pixels**: for each channel that is there, a square of floats with one column and one row more than the picture. The first row and the first value of each row are not part of the picture, and the reader skips them.

The width of the area in nanometres is the largest range × piezo factor × range × gain / 65535.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Gwyddion's news list](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/NEWS), version 2.17 (2009)
- [Gwyddion's list of formats](https://gwyddion.net/documentation/user-guide-en/file-formats.html)
- [apefile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/apefile.c)
