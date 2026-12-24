---
id: psf2ams-font
name: "PSF2AMS font"
also_known_as: ["PSFCOM"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["com"]
mime_types: []
platforms: ["Amstrad PCW", "Amstrad CPC", "ZX Spectrum +3", "CP/M"]
developers: ["John Elliott"]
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
needs: ["date"]
---

# PSF2AMS font

A screen font for Amstrad's CP/M computers inside a program that loads it. The command `psf2ams`, part of John Elliott's PSF Tools, makes it from a [PC Screen Font (PSF)](../p/pc-screen-font.md).

## How to recognise it

`EB 04 EB C3` at the start, and `Font converted with PSF2AMS` from offset 16. In files with characters 16 rows high the word is written `Converted`, with a capital.

## Versions and variants

| Kind | What is different |
|---|---|
| 8 × 8 | 2 KB of letters |
| 8 × 16 | 4 KB of letters. The PcW16 shows them in full, and the loader makes them half as high for the others |

## What opens it

| Program | What it does |
|---|---|
| CP/M on the PCW, CPC, Spectrum +3 or PcW16 | starting the file loads the font |
| [PSF Tools](https://www.seasip.info/Unix/PSF/index.html) (C) | `ams2psf` turns it into a PSF font |
| [monobit](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/raw/comloaders.py) (Python) | reads it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [John Elliott: PSF Tools](https://www.seasip.info/Unix/PSF/index.html)
- [monobit: `comloaders.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/raw/comloaders.py), source of a reader, with a table taken from the source of PSF Tools

## Samples

- [John Elliott: Letafont](https://www.seasip.info/Unix/PSF/Amstrad/Letafont/index.html): 16 fonts in this form

## Original software

- [PSF Tools](https://www.seasip.info/Unix/PSF/index.html), with source

## Related formats

- [PC Screen Font (PSF)](../p/pc-screen-font.md): what it is made from
- [LETAFONT and UDG fonts](../l/letafont-font.md): an older loader for the PCW

## Technical specification

From the source of monobit. Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 15 | start of the program. Its first bytes let MS-DOS end it with a message |
| 15 | 31 | a carriage return, the text above, a new line and `1A` |
| 46 | 2 | size of the letters in bytes, 2,048 or 4,096 |
| 48 | 2 | place of the letters in memory. Take off 256 to get the place in the file |

Each character is 8 pixels wide and has one byte for each row, from the top. The highest bit is the left pixel. The height is only told by the letter `c` or `C` in the text: 8 rows or 16.

## Open questions and notes

- Since version 1.1.0 of PSF Tools, a font with fewer than 256 characters changes only those. How such a file differs was not looked up.

## Sources

- Date: no source
- [John Elliott: PSF Tools](https://www.seasip.info/Unix/PSF/index.html)
- [monobit: `comloaders.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/raw/comloaders.py)
