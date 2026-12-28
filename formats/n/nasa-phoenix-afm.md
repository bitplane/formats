---
id: nasa-phoenix-afm
name: "NASA Phoenix AFM data"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["dat", "lbl", "tab"]
mime_types: []
platforms: []
developers: ["NASA"]
first_released: "<=2018"
date_basis: "sourced limit: Gwyddion's news list, which says when the reader was added"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "original software", "documentation"]
---

# NASA Phoenix AFM data

Scans from the atomic force microscope on Phoenix, the NASA lander on Mars. The files follow the rules of the Planetary Data System (PDS): a text label describes the numbers.

## How to recognise it

The file, or the `.lbl` file next to it, starts with `PDS_VERSION_ID`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [phoenix.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/phoenix.c), Gwyddion's reader, in a copy of its source on GitHub
- [Papers on the MECA archives](https://pds-geosciences.wustl.edu/missions/phoenix/meca.htm): the page links descriptions of both kinds of files and a report on the microscopes. They were not opened for this page

## Samples

- [MECA data of Phoenix](https://pds-geosciences.wustl.edu/missions/phoenix/meca.htm) at the Planetary Data System: the page that leads to the instrument's archives. Its folders were not opened for this page

## Original software

Not found. archive.org was searched. The [page of the Planetary Data System](https://pds-geosciences.wustl.edu/missions/phoenix/meca.htm) offers the data and documents but no program.

## Related formats

None known.

## Technical specification

From Gwyddion's source. No second reader was compared.

The label has lines `name = value`, grouped by `OBJECT = …` and `END_OBJECT`. The line `END` closes it. Names with a `^` in front say where the numbers are: in the same file, or in a table with the extension `.tab`.

The numbers of a `.dat` file are records, one for each channel. They are big-endian and start with a header of 36 bytes. It has times, the length of the data, the number of the record, a kind (2 is a scan), and the width and height with 2 bytes each.

The rows follow. Each row has 8 bytes of its own and then one signed byte per point:

| Offset | Size | Contents |
|---|---|---|
| 0 | 1 | direction, 0 forward or 1 backward |
| 1 | 1 | mask of the channels |
| 2 | 2 | number of the row |
| 4 | 2 | offset Z for the heights, signed |
| 6 | 1 | gain G for the heights |
| 7 | 1 | not used |

Channel 1 is the error signal, channel 2 the height. A height in micrometres is value × 13.6 / 255 / 2^G + Z × 13.6 / 65535. For the error signal the value in volts is value × 20 / 255 - 0.05, and the zero depends on a setting that is not in the file. Comments in Gwyddion's source disagree with two published statements: that Z has a range of 0 to 255, and, in the header, that the bytes have no sign. Gwyddion turns the forward rows round, left to right.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Gwyddion's news list](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/NEWS)
- [phoenix.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/phoenix.c)
