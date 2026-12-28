---
id: atc-spmx
name: "SPMx (ATC)"
also_known_as: ["SPMxFormat"]
kinds: ["scientific or geospatial"]
extensions: ["spm"]
mime_types: []
platforms: ["Windows"]
developers: ["Advanced Technologies Center"]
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
needs: ["date", "samples", "documentation"]
---

# SPMx (ATC)

Data from scanning probe microscopes: a ZIP archive with a description in XML and files of plain numbers. Gwyddion's list says "ATC SPMxFormat", and its news list adds the name FemtoScan.

## How to recognise it

A ZIP archive, so the file starts with `PK`. It holds a file `main.xml` with the root element `spmx`. The names of the files with the numbers contain `.chnl.raw`. The extension is `.spm`, which many other formats use too.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [spmxfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/spmxfile.c), Gwyddion's reader, in a copy of its source on GitHub

## Samples

None recorded yet.

## Original software

- [FemtoScan Online, trial versions](http://www.femtoscan.ru/software/demo-version/), Windows, the maker's own page in Russian with eleven versions from 2.2.184 to 2.4.26; for example [2.2.184](http://www.femtoscan.ru/upload/files/femtoscan.2.2.184.zip) and [2.4.25](http://www.femtoscan.ru/upload/files/femtoscan.2.4.25.zip)

## Related formats

- [FemtoScan SPM and text](../f/femtoscan.md): older files of FemtoScan

## Technical specification

From Gwyddion's source. No second reader was found.

`main.xml` describes the data with these elements:

| Element | Contents |
|---|---|
| `var` | a setting, with the attribute `id` |
| `stream` | a file of numbers, with `id`, `name` and `blocksize` |
| `axis` | an axis, with `scale`, `units` and `start` |
| `dimension` | its attribute `length` gives the number of points along an axis |
| `subimage` | one picture of the stream |
| `data` | leads to the file: `ref` is its name without `.raw` |

The file `REF.raw` holds signed 16-bit little-endian numbers. The pictures follow one after the other, each with width × height values.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Gwyddion's news list](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/NEWS), version 2.39 (2014)
- [Gwyddion's list of formats](https://gwyddion.net/documentation/user-guide-en/file-formats.html)
- [spmxfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/spmxfile.c)
- Developer: [FemtoScan Online](http://www.femtoscan.ru/software/femtoscan_online/)
