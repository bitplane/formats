---
id: dme-gdef
name: "DME GDEF"
also_known_as: ["General Data Exchange Format"]
kinds: ["scientific or geospatial"]
extensions: ["gdf"]
mime_types: []
platforms: []
developers: ["Danish Micro Engineering"]
first_released: "<=2010"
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

# DME GDEF

Pictures and other data from the scanning probe microscopes of DME (Danish Micro Engineering). A file is a tree of named variables, so programs can skip what they do not know.

## How to recognise it

The file starts with `GDEF` and the bytes `00 02`. The extension is `.gdf`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [gdeffile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/gdeffile.c), Gwyddion's reader, in a copy of its source on GitHub

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for the name of the maker. The [maker's site](https://www.dme-spm.com/) offers no such program now. Its [copy of 2008](https://web.archive.org/web/20080509163744/http://www.dme-spm.com/freeware.html) offers only a calculator, the DME Calculator, that was part of the package for controlling the instruments.

## Related formats

- [DME MIF](../d/dme-mif.md): another format of the same maker

## Technical specification

From Gwyddion's source. No second reader was found. Numbers are little-endian.

**Header**: `GDEF`, version (16 bits, 0x0200), 2 unused bytes, time in seconds since 1970 (32 bits), length of the description (32 bits) and the description.

**Block**: the letters `CB`, 2 unused bytes, the number of variables (32 bits), the number of values in each variable (32 bits), a byte that is not 0 if another block follows, and 3 unused bytes. Then come the variables, each with a name of 50 characters and a type of 32 bits:

| Type | Contents |
|---|---|
| 0 | signed 32 bits |
| 1, 2 | 32-bit and 64-bit floating point |
| 3, 4 | unsigned 16 and 32 bits |
| 5 | character |
| 6 | text. Gwyddion does not read it |
| 7 | more blocks, which follow at once |
| 8 | yes or no, one byte |

The values are not next to the names. They follow after the whole block with all the blocks inside it, in the same order.

**Pictures**: a block with these variables:

| Variable | Contents |
|---|---|
| `Columns`, `Lines` | width and height in pixels |
| `MissingLines` | rows that were not measured |
| `MaxWidth`, `MaxHeight` | size of the area |
| `ZUnit` | 0 m, 1 V, 2 A, 3 N, 4 degrees, 5 none, 6 1/m |
| `SourceChannel` | what was measured, such as 11 for height, 12 for phase, 14 for current |
| `Data` | a block with the variable `Value`, the pixels as 32-bit floating point numbers |
| `Comment` | comment |

The first stored row is the bottom row. Gwyddion multiplies the phase by 18 to get degrees.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Gwyddion's news list](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/NEWS), version 2.21 (2010)
- [Gwyddion's list of formats](https://gwyddion.net/documentation/user-guide-en/file-formats.html)
- [gdeffile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/gdeffile.c)
