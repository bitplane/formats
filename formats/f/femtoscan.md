---
id: femtoscan
name: "FemtoScan SPM and text"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["spm", "txt"]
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

# FemtoScan SPM and text

Pictures from scanning probe microscopes with the FemtoScan software. The binary form is built like [NanoScope](../d/digital-instruments-veeco-nanoscope.md) files. The text form is a table with the places of the points along the edges.

## How to recognise it

| Kind | Start of the file |
|---|---|
| SPM | `\*Surface file list` and a line end |
| text | a tab, `X,nm`, a tab, `0` and a tab |

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads both kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [femtoscan.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/femtoscan.c), Gwyddion's reader for the binary kind, in a copy of its source on GitHub
- [femtoscan-txt.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/femtoscan-txt.c), its reader for the text kind

## Samples

None recorded yet.

## Original software

- [FemtoScan Online, trial versions](http://www.femtoscan.ru/software/demo-version/), Windows, the maker's own page in Russian with eleven versions from 2.2.184 to 2.4.26; for example [2.2.184](http://www.femtoscan.ru/upload/files/femtoscan.2.2.184.zip) and [2.4.25](http://www.femtoscan.ru/upload/files/femtoscan.2.4.25.zip)

It was not opened for this page.

## Related formats

- [Digital Instruments / Veeco NanoScope](../d/digital-instruments-veeco-nanoscope.md): the model for the header
- [SPMx (ATC)](../a/atc-spmx.md): a later format

## Technical specification

From Gwyddion's source. No second reader was found.

**Binary file**: a text header with sections. A line `\*name` starts a section, and the other lines have the form `\key: value`. The key `Data length` in the first section is the length of the header. Each picture has a section with these keys:

| Key | Contents |
|---|---|
| `Samps/line`, `Number of lines` | width and height in pixels |
| `Scan size`, `Scan size Y` | size of the area, with the unit |
| `Data offset`, `Data length` | place of the pixels in the file |
| `Image data` | what was measured |
| `Z scale` | height range, with the unit |

The pixels are signed 16-bit little-endian numbers. Each one times `Z scale` / 65536 is the height. The first stored row is the bottom row.

**Text file**: the first line holds the places of the columns in nanometres. The second line starts with `Y,nm` and `Z,` with the unit of the heights. Each further line holds the place of the row and then the heights.

## Open questions and notes

None recorded yet.

## Sources

- Maker, platform: [the maker's page on the program](http://www.femtoscan.ru/software/femtoscan_online/)
- Date: [Gwyddion's news list](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/NEWS), versions 2.38 (text) and 2.39 (SPM), both 2014
- [Gwyddion's list of formats](https://gwyddion.net/documentation/user-guide-en/file-formats.html)
- [femtoscan.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/femtoscan.c)
- [femtoscan-txt.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/femtoscan-txt.c)
