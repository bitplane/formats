---
id: intelliwave-esd
name: "IntelliWave ESD"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["esd"]
mime_types: []
platforms: []
developers: ["Engineering Synthesis Design, Inc."]
first_released: "<=2001"
date_basis: "sourced limit: a conference volume of August 2001 names the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software", "documentation"]
---

# IntelliWave ESD

Measurements from IntelliWave, a program for interferometers. These find the shape of a surface from the stripes that light makes on it. One file can hold the surface, the stripe pictures it came from, and maps made from it.

## How to recognise it

The first four bytes are `ESD` and a space. The extension is `.esd`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [intelliwave.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/intelliwave.c), Gwyddion's reader, in a copy of its source on GitHub

The reader refers to a description by the maker. It has not been found on the web.

## Samples

None recorded yet.

## Original software

Not found. The old address of the maker doesn't answer, his newer site refuses automatic readers, and archive.org has no such program (on 28 December 2026).

## Related formats

None known.

## Technical specification

From Gwyddion's source. No second reader was found. Numbers are little-endian.

**Header**, 1024 bytes:

| Offset | Size | Contents |
|---|---|---|
| 0 | 50 | name, starts with `ESD ` |
| 50 | 50 | version |
| 100 | 4 | reserved |
| 104 | 400 | 100 file offsets of 4 bytes, one for each kind of data. 0 means "not there". The reader refuses a file with FFFFFFFF, FFFFFFFE or 1 among the first 50, as an unknown version |
| 504 | 4 | number of data sets |
| 508 | 516 | reserved |

**Settings**, 962 bytes, right after the header:

| Offset | Size | Contents |
|---|---|---|
| 0 | 50 | name |
| 50 | 2 | probably padding |
| 52 | 4 | type |
| 56 | 12 | width, height and their product, 4 bytes each |
| 68 | 4 | number of stripe pictures |
| 72 | 4 | wavelength, 32-bit floating point like the next three |
| 76 | 4 | waves per stripe |
| 80 | 4 | shape of a pixel |
| 84 | 4 | value that marks a bad point |
| 88 | 200 | 50 flags of 4 bytes |
| 288 | 32 | limits of the used area in x and y |
| 320 | 476 | reserved |
| 796, 846 | 50 each | time of the stripe pictures, time of the surface |
| 896 | 66 | settings of the stripes |

**Kinds of data**, by their place in the list of offsets:

| Number | Contents |
|---|---|
| 0 | the surface: 32-bit floating point numbers. Times the wavelength in micrometres they give the height |
| 1 | surface for comparison |
| 2 | phase before unwrapping |
| 3 | strength of the stripes |
| 4 | mask of the user |
| 5 | mask of bad points |
| 10 | the stripe pictures: five planes of 16-bit values |
| 26, 27 | sharpness maps |
| 35 to 40 | slopes and curvatures |
| 41 to 44 | more surfaces |

## Open questions and notes

None recorded yet.

## Sources

- Date, maker: [Optomechanical Design and Engineering](https://archive.org/details/optomechanicalde4444unse), SPIE volume 4444, 2001, by its searchable text
- Date: [Gwyddion's news list](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/NEWS)
- [intelliwave.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/intelliwave.c)
