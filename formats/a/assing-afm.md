---
id: assing-afm
name: "Assing AFM"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["afm"]
mime_types: []
platforms: []
developers: []
first_released: "<=2005"
date_basis: "sourced limit: the year of the copyright in Gwyddion's reader"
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

# Assing AFM

Square pictures from an atomic force microscope that Gwyddion calls Assing. The file is little more than the 16-bit pixels, with 6 bytes before them and 4 after.

## How to recognise it

There is no signature. The length of the file must be 2 × size × size + 10, where the size is the 16-bit little-endian number at the start. The extension is `.afm`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [assing-afm.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/assing-afm.c), Gwyddion's reader and writer, in a copy of its source on GitHub

## Samples

None recorded yet.

## Original software

Not found. archive.org and the web were searched for the maker Assing. The maker's site refuses automated readers.

## Related formats

- [Quesant AFM](../q/quesant-afm.md): other files with the same extension

## Technical specification

From Gwyddion's source. No second reader was found. Numbers are little-endian.

| Contents | Type |
|---|---|
| width in pixels. The height is the same | 16 bits |
| width of the area in ångström. The height is the same | 32-bit float |
| pixels | signed 16 bits |
| difference between the highest and the lowest point in ångström | 32-bit float |

The pixels are stored by columns: the first value is the bottom left corner, and the next one is above it. Their values have no unit of their own. Stretch them so that the difference between the largest and the smallest equals the last number of the file.

## Open questions and notes

None recorded yet.

## Sources

- Date: [assing-afm.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/assing-afm.c)
- [Gwyddion's list of formats](https://gwyddion.net/documentation/user-guide-en/file-formats.html)
