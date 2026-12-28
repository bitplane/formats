---
id: asylum-research-ardf
name: "Asylum Research ARDF"
also_known_as: ["ARDF"]
kinds: ["scientific or geospatial"]
extensions: ["ardf"]
mime_types: []
platforms: []
developers: ["Asylum Research"]
first_released: "<=2023"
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

# Asylum Research ARDF

Data of atomic force microscopes by Asylum Research. A file can hold pictures of a surface and also "volumes", with a whole curve measured at each point.

## How to recognise it

The letters `ARDF` are at offset 8. The extension is `.ardf`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ardf.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/ardf.c), Gwyddion's reader, in a copy of its source on GitHub

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for the maker, without a result. The maker now belongs to Oxford Instruments, whose [pages on its software](https://afm.oxinst.com/products/afm-software-family/) offer no download.

## Related formats

- [NT-MDT data (MDT)](../n/nt-mdt.md): another maker's files, also with pictures and curves

## Technical specification

From Gwyddion's source. No second reader was found. Numbers are little-endian.

The whole file is made of items. Each has a head of 16 bytes:

| Offset | Size | Contents |
|---|---|---|
| 0 | 4 | checksum (CRC-32) |
| 4 | 4 | length in bytes, with this head |
| 8 | 4 | type, four letters |
| 12 | 4 | depends on the type |

The first item has the type `ARDF`. After it comes the table `FTOC`, and right after that table comes `TTOC`.

**Tables**: after the item head come the length of the table (64 bits), the number of entries and the length of one entry (32 bits each). The entries are items too:

| Length | Contents after the item head | Used for |
|---|---|---|
| 24 | position in the file (64 bits) | `IMAG`, `VOLM`, `NEXT`, `NSET`, `THMB` |
| 32 | number (64 bits), position (64 bits) | `TOFF`, texts |
| 40 | counters of points and lines (32 bits each), 8 bytes, position (64 bits) | `VOFF`, lines of a volume |
| other | 32-bit floating point numbers | `IDAT`, a row of a picture |

An entry that is not used has the type 0.

**Texts**: an item `TEXT` holds 4 bytes, a length of 32 bits and the text. Lines end with a carriage return.

**Pictures**: an entry `IMAG` leads to a table `IMAG`, followed by the picture's own `TTOC`. The item `IDEF` holds the numbers of points and lines (32 bits each), 96 bytes and the title in 32 characters. The table `IBOX` holds the rows, and an item `GAMI` ends the picture.

**Volumes**: an entry `VOLM` leads to the table `VOLM` with its `TTOC`. The item `VDEF` holds the numbers of points and lines, 144 bytes and the title. One `VCHN` item for each channel holds a name of 32 characters. An item `XDEF` holds text. The table `VTOC` holds the positions of the lines, and `MLOV` ends the volume. At each position there is one group for each point:

| Item | Contents |
|---|---|
| `VSET` | numbers of the curve, line and point, 4 bytes, positions of the previous and the next `VSET` (64 bits each) |
| `VNAM` | a name |
| `VDAT` | one for each channel: numbers of the curve, line and point, count of values, type of curve, three numbers, 8 bytes, then 32-bit floating point values |
| `XDAT` | further data |

The lines of a volume can run in turn from left to right and from right to left.

## Open questions and notes

Gwyddion's reader takes the number of `IDAT` rows as the width of the picture and the length of a row as its height.

## Sources

- Date: [Gwyddion's news list](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/NEWS), version 2.64 (2023)
- [Gwyddion's list of formats](https://gwyddion.net/documentation/user-guide-en/file-formats.html)
- [ardf.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/ardf.c)
