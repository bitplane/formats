---
id: edwin-font
name: "EDWIN font"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fnt"]
mime_types: []
platforms: []
developers: ["University of Edinburgh"]
first_released: "<=1987"
date_basis: "sourced limit: the name of a folder with such fonts"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# EDWIN font

Dot fonts for EDWIN, a graphics library of the University of Edinburgh. They are plain text: rows of pixels as numbers.

## How to recognise it

Plain text. The first line has two numbers, the first and the last character, often `0 127`. Every other line begins with the character's number and a colon.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [monobit](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/text/edwin.py) (Python) | reads and writes them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [monobit: `edwin.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/text/edwin.py), source of a reader

## Samples

- [Edinburgh computer history archive: EDWIN, August 1987](https://gtoal.com/history.dcs.ed.ac.uk/archive/apps/edwin/edwin-apm-August87/): `BANTAM.FNT`, `IGOR.FNT`

## Original software

- [The same folder](https://gtoal.com/history.dcs.ed.ac.uk/archive/apps/edwin/edwin-apm-August87/) has source code of EDWIN

## Related formats

- [Hershey font](../h/hershey-font.md): letters made of lines
- [GIMMS vector font](../g/gimms-font.md): another font that EDWIN's routines draw

## Technical specification

From the source of monobit.

- First line: number of the first and of the last character, in decimal.
- Then a line for each character: its number and a colon, its height, its width, and a decimal number for each row, from the top.

In the number of a row the lowest bit is the left pixel. The left bracket in `BANTAM.FNT` has the rows 4 2 1 1 1 2 4 0 0.

monobit takes the characters in order and does not use the number before the colon. It sets characters of different height so that their tops line up.

## Open questions and notes

None recorded yet.

## Sources

- [monobit: `edwin.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/text/edwin.py)
