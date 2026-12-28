---
id: anfatec
name: "Anfatec microscope data"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["txt", "par", "int"]
mime_types: []
platforms: ["Windows"]
developers: ["Anfatec"]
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
needs: ["date", "samples", "documentation"]
---

# Anfatec microscope data

Pictures from the scanning probe microscopes of Anfatec. A text file describes the measurement, and each picture is in a file of its own.

## How to recognise it

The text file has the line `;ANFATEC Parameterfile` near its start, and then a line that starts with `Version`. The pictures are in files with the extension `.int`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [anfatec.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/anfatec.c), Gwyddion's reader, in a copy of its source on GitHub

## Samples

None recorded yet.

## Original software

- [Anfatec Scan 19f](https://www.anfatec.net/de/Support/2_SPM/sxm19f.zip), June 2010, the last version for Windows XP, with an example of its settings
- [Anfatec Scan 21.B](https://www.anfatec.net/de/Support/2_SPM/SXM21B.zip), October 2013
- [Software page of the maker](https://www.anfatec.de/support/02_spm/sxm_softwaresupport.html), also version 26.38 of 2019 and 28.29 of April 2026

None of them was opened for this page.

## Related formats

None known.

## Technical specification

From Gwyddion's source. No second reader was found.

The text file has lines of the form `key : value`:

| Key | Contents |
|---|---|
| `xPixel`, `yPixel` | width and height in pixels |
| `XScanRange`, `YScanRange` | size of the area |
| `XPhysUnit`, `YPhysUnit` | their units |
| `xCenter`, `yCenter` | centre of the area |

Each picture has a section between the lines `FileDescBegin` and `FileDescEnd`. It has a title (`Caption`), the name of the file with the numbers (`FileName`), a factor (`Scale`) and a unit (`PhysUnit`).

The file with the numbers has no header. It holds width × height signed 32-bit little-endian numbers. Each one times the factor is the measured value.

Sets of curves are described in the same way. Their data are text tables with tabs.

## Open questions and notes

Gwyddion's list gives `.par` as the extension of the text file, but its reader looks for `.txt`.

## Sources

- Date: [Gwyddion's news list](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/NEWS), version 2.22 (2010)
- [Gwyddion's list of formats](https://gwyddion.net/documentation/user-guide-en/file-formats.html)
- [anfatec.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/anfatec.c)
