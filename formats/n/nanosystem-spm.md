---
id: nanosystem-spm
name: "NanoSystem profilometry"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["spm"]
mime_types: []
platforms: []
developers: ["NanoSystem"]
first_released: "<=2018"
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

# NanoSystem profilometry

Height maps from the optical profilers of the company NanoSystem.

## How to recognise it

The file starts with `C8 00`. The first text follows at once, with its length in front. Many other microscope formats use the extension `.spm` too.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [nanosystemz.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/nanosystemz.c), Gwyddion's reader, in a copy of its source on GitHub

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched; the maker's site could not be opened, and the web archive's list of nanosystemz.com has no program.

## Related formats

None known.

## Technical specification

From Gwyddion's source, which was made from files and not from a description. No second reader was found. Numbers are little-endian.

1. `C8 00`
2. four texts, each with its length in front: comment, date and time, setup, and one more
3. a part of 38 bytes with settings:
   - a byte for the kind of measurement: 1 for phase shifting, 4 for white light
   - a byte that is 13 if the width is present. If it is 0, the width is taken as 640
   - width and height, 4 bytes each
   - 4 bytes of unknown meaning
   - size of a point in x and y in millimetres, 32-bit floats
   - bytes that are zero, and a factor as a 32-bit float
4. the heights in micrometres, 32-bit floats, bottom row first
5. one byte per point: 1 means the height is good. The values 2 and 8 were seen for bad points

## Open questions and notes

None recorded yet.

## Sources

- Date: [Gwyddion's news list](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/NEWS)
- [nanosystemz.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/nanosystemz.c)
