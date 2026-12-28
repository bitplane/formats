---
id: aist-nt
name: "AIST-NT"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["aist"]
mime_types: []
platforms: []
developers: ["AIST-NT"]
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

# AIST-NT

Measurements from the scanning probe microscopes of AIST-NT. A file holds a tree of folders with pictures and curves. The software writes it with the data streams of the Qt toolkit.

## How to recognise it

There is no signature. The extension is `.aist`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [aistfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/aistfile.c), Gwyddion's reader, in a copy of its source on GitHub

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for "AIST-NT". The maker's site, aist-nt.com, did not answer; its [download page of 2013](https://web.archive.org/web/20130113025233/http://www.aist-nt.com/download/) in the web archive has papers only.

## Related formats

- [NT-MDT data (MDT)](../n/nt-mdt.md): files from another maker, also with many pictures in one file

## Technical specification

From Gwyddion's source. No second reader was found. The outer structure is what Qt writes: numbers are big-endian. A text is a length in bytes (32 bits) and characters of 16 bits, also big-endian. A block of bytes is a length (32 bits, -1 for an empty block) and the bytes.

The file is a tree. Each part starts with a byte that tells whether it holds data:

| Byte | What follows |
|---|---|
| 0 | a folder: name, number of parts in it, and the parts |
| other | data: a text with the type, `raster` or `curve`, and a block of bytes with the contents |

**`raster`**, a picture:

1. two texts: the identifier and the name. Then a text with a description
2. index, width and height, 32 bits each
3. left, right, top and bottom edge of the area, 64-bit floating point numbers
4. three texts with the units of x, y and z. The unit is in square brackets
5. a block with width × height floating point numbers of 64 bits. Unlike the rest, these are little-endian. The first row is the bottom row
6. a block with one byte for each pixel. It is not 0 where the pixel was measured
7. settings of the view

**`curve`** has the same start, then a number of points and two lists of 64-bit numbers for x and y.

## Open questions and notes

The name of the format is that of the maker. Whether the maker uses another name is not known.

## Sources

- Date: [Gwyddion's news list](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/NEWS), version 2.19 (2009)
- [Gwyddion's list of formats](https://gwyddion.net/documentation/user-guide-en/file-formats.html)
- [aistfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/aistfile.c)
