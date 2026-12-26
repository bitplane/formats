---
id: adobe-swatch-exchange
name: "Adobe Swatch Exchange"
also_known_as: ["ASE"]
kinds: ["vector", "raster"]
extensions: ["ase"]
mime_types: []
platforms: ["Windows", "Macintosh"]
developers: ["Adobe"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: ["fmt/1816"]
  wikidata: ["Q105853679"]
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "date", "a description from Adobe"]
---

# Adobe Swatch Exchange

A palette to carry colours between Adobe's programs. Colours have names, can be put in groups and keep their kind, such as RGB or CMYK.

## How to recognise it

The first four bytes are `ASEF`. After them come 0, 1, 0, 0: version 1.0.

Aseprite's pictures also end in `.ase` but have other bytes at the start.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [SwatchBooker](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/adobe_ase.py) (Python) | reads and writes |
| [Scribus](https://github.com/scribusproject/scribus/blob/5aa8e710903e396cca7e3d6bd8326fe35d36c850/scribus/palettes/paletteloader_adobe_ase.cpp) (C++) | reads |
| [GIMP](https://github.com/GNOME/gimp/blob/b2325c1df8409e59c088482c5b2381e044aa0a29/app/core/gimppalette-load.c) (C) | reads |
| [Krita](https://github.com/KDE/krita/blob/dd8726dc78dcababb9ac6f884be5d8abd2db27a1/libs/pigment/resources/KoColorSet.cpp) (C++) | reads |
| [LibreOffice](https://github.com/LibreOffice/core/blob/3522c0c1d1b0d1ef3ab59d1e3b5622731611688c/svx/source/tbxctrls/Palette.cxx) (C++) | reads |
| [UniConvertor](https://github.com/sk1-project/uniconvertor/blob/973d5b6f8fccce7e7bf9bc88e91bc80f9f9d9472/src/uc2/formats/ase/ase_model.py) (Python) | reads and writes |
| [AsepriteSwatchExchange](https://github.com/behreajj/AsepriteSwatchExchange/blob/259cdba4936005e59d6103c0b196fea683c8ff28/aseSwatchIo.lua) (Lua) | reads and writes, inside Aseprite |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [adobe_ase.py](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/adobe_ase.py) of SwatchBooker, a reader and writer
- [Adobe Swatch Exchange](http://justsolve.archiveteam.org/wiki/Adobe_Swatch_Exchange) at Just Solve the File Format Problem

## Samples

None recorded yet.

## Original software

Programs of Adobe such as Photoshop, Illustrator and InDesign.

## Related formats

- [Photoshop Color Swatches](../p/photoshop-color-swatches.md), the older form of Photoshop
- [Adobe Color Book](../a/adobe-color-book.md), for printed colour books
- [Aseprite](../a/aseprite.md), a picture format with the same ending

## Technical specification

All numbers have the high byte first. Real numbers have 4 bytes.

### Head

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `ASEF` |
| 4 | 2 | version, 1 |
| 6 | 2 | 0 |
| 8 | 4 | number of blocks |

### A block

| Size | Meaning |
|---|---|
| 2 | kind: hexadecimal C001 opens a group, C002 closes it, 0001 is a colour |
| 4 | length of the rest of the block |
| 2 | length of the name in characters, counting the zero at the end |
| | the name in UTF-16, high byte first, with a zero at the end |

A block that closes a group is empty; its length is 0.

### A colour, after the name

| Size | Meaning |
|---|---|
| 4 | `RGB `, `CMYK`, `LAB ` or `Gray` |
| 12, 16 or 4 | the values as real numbers: three for RGB and Lab, four for CMYK, one for gray |
| 2 | use: 0 global, 1 spot colour, 2 neither |

The values run from 0 to 1. In Lab only the lightness does; a and b are in their usual numbers.

For gray, SwatchBooker, GIMP, Krita and LibreOffice take 1 as white. Scribus takes the value as black ink.

## Open questions and notes

- Krita looks for the word `GRAY` in capitals, SwatchBooker for `Gray`. LibreOffice takes either.
- Whether groups can be put inside groups is not certain. SwatchBooker writes them, but its reader goes back to the top at each end of a group.

## Sources

- Date: no source
- [adobe_ase.py](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/adobe_ase.py)
- [Adobe Swatch Exchange](http://justsolve.archiveteam.org/wiki/Adobe_Swatch_Exchange)
