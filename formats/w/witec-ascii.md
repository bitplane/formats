---
id: witec-ascii
name: "WITec ASCII export"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["dat"]
mime_types: []
platforms: []
developers: ["WITec"]
first_released: "<=2011"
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

# WITec ASCII export

One picture as text, as WITec's programs export it.

## How to recognise it

The first line is `//Exported ASCII-File`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [witec-asc.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/witec-asc.c), Gwyddion's reader, in a copy of its source on GitHub

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched for WITec. The maker's [download page](https://web.archive.org/web/20120615003632/http://www.witec.de:80/en/download/) of June 2012 (archived copy) has papers and pictures; no program was seen there.

## Related formats

- [WITec Project](../w/witec-project-wip.md): the project files of the same maker

## Technical specification

From Gwyddion's source. No second reader was found. Lines `name = value` come first:

| Name | Meaning |
|---|---|
| `PointsPerLine`, `LinesPerImage` | width and height |
| `ScanWidth`, `ScanHeight`, `ScanUnit` | size of the area and its unit |
| `DataUnit` | unit of the values |
| `ImageName` | title, sometimes in quotes |

After the line `[Data]` the values follow as text, row after row.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Gwyddion's news list](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/NEWS)
- [witec-asc.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/witec-asc.c)
