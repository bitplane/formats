---
id: ambios-amb
name: "Ambios AMB"
also_known_as: ["TrueMap data"]
kinds: ["scientific or geospatial"]
extensions: ["amb"]
mime_types: []
platforms: []
developers: ["Ambios Technology"]
first_released: ""
date_basis: "no source"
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

# Ambios AMB

Heights of a surface, from the measuring instruments of Ambios. The first line names it a data file of TrueMap, a program for such measurements.

The step meters of Ambios write single lines of heights in other files, `.dat` or `.xml`. Those are curves and no pictures.

## How to recognise it

The file starts with the line `Binary TrueMap Data File \ Ambios File Format`, ended by CR LF. The extension is `.amb`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads; its list marks the reader as unfinished |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ambfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/ambfile.c), Gwyddion's reader, in a copy of its source on GitHub
- [ambprofile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/ambprofile.c), Gwyddion's reader for the files with single lines

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for Ambios Technology and TrueMap. The maker's site, ambiostech.com, was looked at in the web archive, as of January 2009; no download was seen.

## Related formats

- [Quesant AFM](../q/quesant-afm.md): Quesant's microscopes

## Technical specification

From Gwyddion's source, which is unfinished. No second reader was found. Numbers are little-endian.

| Offset | Size | Contents |
|---|---|---|
| 0 | 49 | first line, see above, and bytes that are not known |
| 49 | 4 | width |
| 53 | 4 | height |
| 57 | 4 | size of the area in millimetres, as a 32-bit floating point number |
| 61 | 4 | not known |
| 65 | 4 × width × height | heights in millimetres, as 32-bit floating point numbers |

**Files with single lines**: the XML form has the root `ProfilometerData`, with the units in `Header/XUnits` and `ZUnits`, and pairs of `X` and `Z` under `DataBlock/Data`. The text form has a line with the date, lines of the form `"Key:","value"`, and then pairs of numbers with a comma between them. Without a unit, micrometres are taken.

## Open questions and notes

Gwyddion takes the area as a square, as only one size was found.

## Sources

- Date: no source
- [Gwyddion's list of formats](https://gwyddion.net/documentation/user-guide-en/file-formats.html)
- [ambfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/ambfile.c)
- [ambprofile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/ambprofile.c)
