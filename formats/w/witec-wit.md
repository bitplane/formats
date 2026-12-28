---
id: witec-wit
name: "WITec WIT"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["wit"]
mime_types: []
platforms: []
developers: ["WITec"]
first_released: "<=2005"
date_basis: "sourced limit: the copyright year in Gwyddion's reader"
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

# WITec WIT

An older format for scans from the microscopes of WITec. The settings stand at the end of the file, behind the pictures.

## How to recognise it

There is no signature. Gwyddion checks whether the sizes in the header fit the length of the file.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [witfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/witfile.c), Gwyddion's reader, in a copy of its source on GitHub

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched for WITec. The maker's [download page](https://web.archive.org/web/20120615003632/http://www.witec.de:80/en/download/) of June 2012 (archived copy) has papers and pictures; no program was seen there.

## Related formats

- [WITec Project](../w/witec-project-wip.md): the later format

## Technical specification

From Gwyddion's source. No second reader was found. Numbers are little-endian.

The header has 16 bytes: number of rows, points per row, number of channels and size of the area, 2 bytes each, and the date. The channels follow one after another as signed 16-bit numbers.

After them come the title, date and time, 20 short names and 20 texts with settings, a comment, and the scales. The scales for x and y come first, then one for each channel. A scale has a factor and an offset, both 32-bit floats, a unit with 8 characters and a name with 48.

Real value = (stored value + 32768) × factor + offset.

## Open questions and notes

None recorded yet.

## Sources

- Date: [witfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/witfile.c)
