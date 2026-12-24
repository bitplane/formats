---
id: witec-project-wip
name: "WITec Project"
also_known_as: ["WIP", "WID"]
kinds: ["scientific or geospatial"]
extensions: [".wip", ".wid"]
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
needs: ["date", "samples"]
---

# WITec Project

Projects of the programs for the Raman and probe microscopes of WITec. A `.wip` file has pictures, spectra and how they are shown. A `.wid` file has only the data.

## How to recognise it

The first eight bytes are `WIT_PRCT` or `WIT_PR06` for a project, `WIT_DATA` or `WIT_DA06` for data.

## Versions and variants

| Version | Program |
|---|---|
| 0–5 | signature `WIT_PRCT` or `WIT_DATA`. Version 5 is Project 2.10 |
| 6 | signature `WIT_PR06` or `WIT_DA06`, Project FOUR |
| 7 | same signature, Suite FIVE |

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |
| [WITio](https://github.com/ElsevierSoftwareX/SOFTX-D-20-00088) | reads and writes; for MATLAB |
| [superman](https://github.com/all-umass/superman/blob/346fc0d590f40bfe0141630e3146ec8e7ee18be3/superman/file_io/WITec.py) | reads the spectra |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [README on WIT-tag format](https://github.com/ElsevierSoftwareX/SOFTX-D-20-00088/blob/15d72d95c9585ab7f2ad249d3f1ee8629896ae80/+WITio/+doc/README%20on%20WIT-tag%20format.txt), a description that comes with WITio
- [wipfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/wipfile.c), Gwyddion's reader, in a copy of its source on GitHub
- [WITec.py](https://github.com/all-umass/superman/blob/346fc0d590f40bfe0141630e3146ec8e7ee18be3/superman/file_io/WITec.py), a reader in Python

## Samples

None recorded yet.

## Original software

WITec Project, Project FOUR and Suite FIVE, by WITec.

## Related formats

- [WITec WIT](../w/witec-wit.md), [WITec ASCII export](../w/witec-ascii.md): other formats of this maker
- [Renishaw WiRE data file (WDF)](../r/renishaw-wdf.md): the format of another maker of Raman microscopes

## Technical specification

From WITio's description and Gwyddion's source, which agree. Numbers are little-endian. After the signature the file is a tree of tags:

| Size | Contents |
|---|---|
| 4 | length of the name |
| | the name |
| 4 | kind |
| 8 | where the contents start in the file |
| 8 | where they end; the first byte after them |
| | the contents |

| Kind | Contents |
|---|---|
| 0 | more tags |
| 2, 3 | 64-bit and 32-bit floats |
| 4, 5 | 64-bit and 32-bit whole numbers |
| 6 | 32-bit numbers without a sign; 16-bit ones have been seen too |
| 7 | bytes or characters |
| 8 | yes or no, one byte |
| 9 | text with its length in 4 bytes |

Kind 1 is an 80-bit float, but probably no file has it.

The root is called `WITec Project ` (with a space at the end) or `WITec Data`. It has `Version`, `Data` and others. In `Data` each object has a pair of tags: `DataClassName 1` with its class and `Data 1` with its contents, and so on.

| Class | Contents |
|---|---|
| `TDGraph` | spectra over an area. `SizeX`, `SizeY`, `SizeGraph`, and the values in `GraphData` |
| `TDImage` | a picture with one value per point |
| `TDBitmap` | a colour picture |
| `TDText` | text |

`DataType` tells how the values are stored: 1 to 4 are signed numbers with 64, 32, 16 and 8 bits, 5 to 7 unsigned ones with 32, 16 and 8 bits, 8 yes or no, 9 and 10 floats with 32 and 64 bits.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Gwyddion's news list](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/NEWS)
- [README on WIT-tag format](https://github.com/ElsevierSoftwareX/SOFTX-D-20-00088/blob/15d72d95c9585ab7f2ad249d3f1ee8629896ae80/+WITio/+doc/README%20on%20WIT-tag%20format.txt)
- [wipfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/wipfile.c)
- [WITec.py](https://github.com/all-umass/superman/blob/346fc0d590f40bfe0141630e3146ec8e7ee18be3/superman/file_io/WITec.py)
