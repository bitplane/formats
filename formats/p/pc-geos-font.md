---
id: pc-geos-font
name: "PC/GEOS bitmap font"
also_known_as: ["GeoWorks font", "NewDeal font", "BSWF"]
kinds: ["game graphics, sprite or bitmap font", "vector"]
extensions: ["fnt"]
mime_types: []
platforms: ["PC/GEOS"]
developers: ["GeoWorks (Berkeley Softworks)"]
first_released: ">=1990"
date_basis: "sourced limit: the first version of the system"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "specification"]
---

# PC/GEOS bitmap font

Fonts of PC/GEOS, a graphic desktop for DOS, sold as GeoWorks Ensemble and later NewDeal. One file has all sizes and styles of a typeface as dots, and can also have outlines.

## How to recognise it

`BSWF`. The first versions of the system had other marks: `80 10` in 1.0 and `EF BE` in 1.2.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| PC/GEOS | uses them |
| [monobit](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/geos/pcgeos.py) (Python) | reads and writes dot fonts from version 2.0 on |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [monobit: `pcgeos.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/geos/pcgeos.py), source of a reader, with names and remarks from the system's own source

## Samples

None recorded yet.

## Original software

- [PC/GEOS](https://github.com/bluewaysw/pcgeos), the system's source code

## Related formats

- [C64 bitmap font (8x8)](../c/c64-bitmap-font.md): fonts of the 8-bit computers on which Berkeley Softworks began

## Technical specification

From the source of monobit. Numbers have 2 bytes, the low one first, if nothing else is said. "Fixed" means 3 bytes: a fraction in 1/256 and a signed number of 2 bytes.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `BSWF` |
| 4 | 1 | minor version, 0 |
| 5 | 1 | major version, 1 |
| 6 | 2 | length of the next part |
| 8 | 2 | number of the font |
| 10 | 2 | maker of the outlines, 0 for dots only |
| 12 | 1 | family: 0 serif, 1 sans serif, 2 script, 4 symbols. Bit 6: letters of the same width |
| 13 | 20 | name |
| 33 | 4 | start and end of the list of sizes |
| 37 | 4 | start and end of the list of outlines |

monobit finds the list of sizes 7 bytes after the number at 33.

**Sizes**, 10 bytes each:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | style. Bits 0 to 6: underlined, struck out, subscript, superscript, italic, bold, outlined |
| 1 | 2 | size in points, then its fraction |
| 3 | 2 | length of the data |
| 5 | 4 | place of the data in the file |
| 9 | 1 | not used |

**Data of a size.** A header of 71 bytes with its length, the maker, average and largest width at 4 and 7, height at 13, baseline at 25, all fixed, first and last character at 40 and 41, and more. Then 8 bytes for each character:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | place of the picture from the start of this data, or 0 |
| 2 | 3 | how far to move on, fixed |
| 5 | 1 | flags. Bit 3: no picture |
| 6 | 2 | not used in a file |

**Picture.** Width in pixels, number of rows, first row and first column, one byte each, the last two signed. Then the rows from the top, each filled up to whole bytes. The highest bit is the left pixel.

## Open questions and notes

None recorded yet.

## Sources

- [monobit: `pcgeos.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/geos/pcgeos.py)
