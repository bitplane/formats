---
id: accurex-ii-text
name: "Accurex II text data"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["txt"]
mime_types: []
platforms: []
developers: ["TopoMetrix"]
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

# Accurex II text data

Pictures of surfaces, written as text by the software of the Accurex II atomic force microscope of TopoMetrix.

## How to recognise it

The file is text. It has the lines `[Header Section]` and `[Data Section]`, and between them keys such as `Stage Type=` and `Probe Type=`. The extension is `.txt`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [accurexii-txt.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/accurexii-txt.c), Gwyddion's reader, in a copy of its source on GitHub

## Samples

None recorded yet.

## Original software

Not found. archive.org and the web were searched for the microscope and its software.

## Related formats

- [Topometrix AFM](../t/topometrix-afm.md): files from another family of microscopes

## Technical specification

From Gwyddion's source. No second reader was found. The text is in ISO 8859-1.

`[Header Section]` holds one `key=value` in each line:

| Key | Contents |
|---|---|
| `Stage Type`, `Probe Type` | the microscope and its probe |
| `Image Size` | width x height of the area, with the unit |
| `Image Resolution` | width x height in pixels |
| `Data Type` | what was measured |

After `[Data Section]` there may be a line `Z-unit:` with the unit of the values. Then follow the values as numbers in text, row by row.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Gwyddion's news list](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/NEWS), version 2.35 (2014)
- [Gwyddion's list of formats](https://gwyddion.net/documentation/user-guide-en/file-formats.html)
- [accurexii-txt.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/accurexii-txt.c)
- [Laser Focus World, 1 January 1998](https://www.laserfocusworld.com/test-measurement/test-measurement/article/16547749/atomic-force-microscope): the Accurex II MS microscope of TopoMetrix
