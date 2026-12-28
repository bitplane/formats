---
id: jeol-jspm
name: "JEOL WinSPM (JSPM)"
also_known_as: ["JEOL JSPM"]
kinds: ["scientific or geospatial"]
extensions: ["tif"]
mime_types: []
platforms: []
developers: ["JEOL"]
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

# JEOL WinSPM (JSPM)

Pictures from scanning probe microscopes by JEOL, as the program WinSPM stores them. The file begins like a [TIFF](../t/tiff.md) file and has the same extension, but it is built in another way.

## How to recognise it

The first four bytes are `49 49 2A 00`, as in a TIFF file. `JEOL SPM` stands at offset 30 and `WinSPM` with a space at offset 62.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads. Its author is not sure of the scales |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [jspmfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/jspmfile.c), Gwyddion's reader, in a copy of its source on GitHub

## Samples

None recorded yet.

## Original software

Not found: archive.org and a web search had no copy of WinSPM, and JEOL's [page of products](https://www.jeol.com/products/scientific/) doesn't show it.

## Related formats

- [JEOL TEM image](../j/jeol-tem-image.md): pictures from JEOL's electron microscopes

## Technical specification

From Gwyddion's source. No second reader was found. Numbers are little-endian.

Offset 10 holds the version of WinSPM in 2 bytes. A chain of blocks follows it:

| Offset in the block | Size | Contents |
|---|---|---|
| 0 | 2 | type |
| 2 | 2 | version |
| 4 | 4 | place of the next block in the file. 0 for the last |
| 8 | 2 | length |

The first block starts at offset 10, and the version of the program comes before its type. So its fields lie two bytes later than in the table.

**First block**, type 1: a comment at offset 102 and the kind of measurement at offset 422 of the block. Kind 1 is a picture; 2 to 8 are other measurements.

**Second block**, type 10, tells about the picture:

| Offset in the block | Size | Contents |
|---|---|---|
| 10 | 4 | place of the pixels in the file |
| 24, 26 | 2 each | width and height |
| 28, 32 | 4 each | width and height in nanometres, floating point |
| 40 | 2 | kind of signal: 1 height, 2 and 3 current, 4 to 6 extra inputs, 7 voltage, 8 force, 9 AFM, 10 friction, 11 phase, 12 magnetic force and so on |
| 42 | 2 | unit: 0 nanoampere, 1 its logarithm, 2 volt, 3 nanometre, 4 nanonewton, 5 degree, 6 hertz, 255 none |

A block of type 30 has three floating point numbers for the scanner at offset 326.

**Pixels**: 32-bit unsigned numbers without packing.

## Open questions and notes

How to turn the pixels into heights is not clear. Gwyddion takes 1 picometre per step, and its author notes that a formula from JEOL gave nothing sensible.

## Sources

- Date: [Gwyddion's news list](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/NEWS)
- [jspmfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/jspmfile.c)
