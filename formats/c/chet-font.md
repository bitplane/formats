---
id: chet-font
name: "CHET font"
also_known_as: ["raw DOS font"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["814", "88", "914"]
mime_types: []
platforms: ["DOS"]
developers: ["Mylex Corporation"]
first_released: "<=1986"
date_basis: "sourced"
registry_ids:
  just_solve: "CHET font"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software"]
---

# CHET font

A screen font for DOS computers as bare data. CHET by Mylex Corporation was a program to edit such fonts and load them. Nothing in the file belongs to CHET alone, and many programs saved the same bytes under other names.

## How to recognise it

No mark. The ending gives the size: `.814` is 8 pixels wide and 14 rows high.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [monobit](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/raw/raw.py) (Python) | reads it, and takes the size from the ending |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Just Solve the File Format Problem: CHET font](http://fileformats.archiveteam.org/wiki/CHET_font)
- [monobit: `raw.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/raw/raw.py), source of a reader

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for the program and Mylex, without a result.

## Related formats

- [PC Screen Font (PSF)](../p/pc-screen-font.md): the same data with a header

## Technical specification

From both sources. The file holds the characters one after another. Each row is one byte, rows go from the top, and the highest bit is the left pixel. A font of 256 characters with 14 rows has 3,584 bytes.

`.914` fonts are for characters 9 pixels wide, but also have only 8 in the file.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Just Solve the File Format Problem: CHET font](http://fileformats.archiveteam.org/wiki/CHET_font)
- [monobit: `raw.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/raw/raw.py)
