---
id: symbos-font
name: "SymbOS font"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fnt"]
mime_types: []
platforms: ["SymbOS", "Amstrad CPC", "MSX"]
developers: []
first_released: ""
date_basis: "no source"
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

# SymbOS font

Small dot fonts of SymbOS, an operating system with windows for computers with a Z80 processor. Letters may have different widths, 8 pixels at most.

## How to recognise it

There is no mark. A usual file has 1538 bytes, and its second byte is 32.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [monobit](https://github.com/robhagemans/monobit) (Python) | reads and writes them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- monobit, [`symbos.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/retro/symbos.py)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [SymbOS graphic](../s/symbos-graphic.md): pictures of the same system

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | height in rows, 1 to 15 |
| 1 | 1 | code of the first letter, usually 32 |
| 2 | | the letters, 16 bytes each |

A letter:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | width in pixels, 1 to 8 |
| 1 | 15 | the rows from the top, one byte each |

The highest bit is the left pixel, and 1 is ink. Rows below the height of the font are not used, but take their place in the file. A full font has 96 letters, from 32 to 127.

## Open questions and notes

- monobit's source speaks of a "specification" with 96 letters. It was not found on the website of SymbOS.

## Sources

- Date: no source
- [monobit, `symbos.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/retro/symbos.py)
