---
id: s94-stm
name: "S94"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["s94"]
mime_types: []
platforms: []
developers: []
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
needs: ["date", "samples", "original software", "documentation", "developer"]
---

# S94

Scans from a tunnelling microscope, with a small header and 16-bit values. Who made the microscope or the program is not known.

## How to recognise it

There is no signature. Gwyddion goes by the extension and checks whether the size in the header fits the length of the file.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [s94file.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/s94file.c), Gwyddion's reader, in a copy of its source on GitHub

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched for S94 and scanning tunneling microscopes, titles and full text, without a result. Gwyddion's reader doesn't name a maker, so no maker's site could be looked at.

## Related formats

None known.

## Technical specification

From Gwyddion's source. No second reader was found. Numbers are little-endian. The header has 60 bytes, in this order:

1. width, height, "x and y exchanged" and mode (0 height, 1 current), 2 bytes each
2. a running number, 4 bytes
3. size in x and y, position in x and y, all in nanometres; speed and voltage: 32-bit floats
4. gain in z and a section, 2 bytes each
5. three settings of the control loop and the current, 32-bit floats
6. angle and a flag, 2 bytes each

The values are signed 16-bit numbers, row after row. Gwyddion mirrors each row, left to right.

- Height in nanometres = value × 5.5 / 65536 × 4 to the power of (gain − 1)
- Current in nanoampere = value × 20 / 65536

## Open questions and notes

None recorded yet.

## Sources

- Date: [Gwyddion's news list](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/NEWS)
- [s94file.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/s94file.c)
