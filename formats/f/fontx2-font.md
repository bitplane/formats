---
id: fontx2-font
name: "FONTX2"
also_known_as: ["FONTX", "DOS/V font"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fnt"]
mime_types: []
platforms: ["DOS/V"]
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
needs: ["date", "developer", "samples", "original software"]
---

# FONTX2

A simple bitmap font for DOS/V, the DOS for Japanese on ordinary PCs. There are two kinds of files: one with the 256 characters of one byte, and one with the Japanese characters of two bytes. A set of fonts has a file of each kind.

## How to recognise it

The file starts with `FONTX2`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [monobit](https://github.com/robhagemans/monobit) | reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [elm-chan: FONTX file format](http://elm-chan.org/docs/dosv/fontx_e.html)
- monobit, [`fontx.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/fontx.py)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [DOS code page fonts (CPI)](../d/dos-code-page-information.md): the fonts of western DOS
- [Hanzi Bitmap Font (HBF)](../h/hanzi-bitmap-font.md)

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 6 | `FONTX2` |
| 6 | 8 | name |
| 14 | 1 | width W |
| 15 | 1 | height H |
| 16 | 1 | 0: one byte for a character. 1: Shift JIS |

**One byte.** 256 pictures follow at offset 17.

**Shift JIS.** At 17 stands the number of blocks N (1 byte). From 18 on each block has its first and its last code (2 bytes each, low byte first). The pictures start at 18 + 4 × N. They stand in the order of the blocks, and a picture is there for every code from the first to the last.

**Picture.** (W + 7) / 8 bytes for a row, with the fraction dropped, times H rows. The rows go from the top down. The highest bit is the left pixel, and spare bits are on the right. 1 is ink.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [elm-chan: FONTX file format](http://elm-chan.org/docs/dosv/fontx_e.html)
- [`fontx.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/fontx.py)
