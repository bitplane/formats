---
id: zemax-grid-sag
name: "Zemax grid sag"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: [".dat"]
mime_types: []
platforms: []
developers: ["Zemax"]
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
needs: ["date", "samples", "documentation"]
---

# Zemax grid sag

The shape of an optical surface as a grid of heights, for the lens design program Zemax. It is a text file.

## How to recognise it

There is no signature. The first line that is not a comment has seven numbers.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [zemax.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/zemax.c), Gwyddion's reader, in a copy of its source on GitHub

## Samples

None recorded yet.

## Original software

Zemax.

## Related formats

None known.

## Technical specification

From Gwyddion's source. No second reader was compared. Lines that start with `!` are comments.

The first line has the width, the height, the step in x and y, a number for the unit, and the position of the middle in x and y. The unit is 0 for millimetres, 1 for centimetres, 2 for inches and 3 for metres.

Each following line has one point: the height, its slope in x, its slope in y, and the mixed second derivative. A fifth number can follow. If it is not 0, the point is not valid.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Gwyddion's news list](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/NEWS)
- [zemax.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/zemax.c)
