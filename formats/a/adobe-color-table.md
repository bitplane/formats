---
id: adobe-color-table
name: "Adobe Color Table"
also_known_as: ["ACT"]
kinds: ["raster"]
extensions: ["act"]
mime_types: []
platforms: ["Windows", "Classic Mac OS", "macOS"]
developers: ["Adobe"]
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
needs: ["samples", "date", "documentation", "specification"]
---

# Adobe Color Table

The colour table of a picture with up to 256 colours, saved by Photoshop as a file of its own. It holds nothing but the colours.

## How to recognise it

There is no mark at the start. The file is 768 bytes long, or 772 with a small tail. Other lengths that divide by 3 also occur.

## Versions and variants

| Length | Meaning |
|---|---|
| 768 bytes | 256 colours |
| 772 bytes | 256 places for colours and 4 bytes after them; SwatchBooker's source says this came with Photoshop CS2 |
| other multiples of 3 | fewer or more colours; the same source says that Fireworks sets almost no limit |

## What opens it

| Program | What it does |
|---|---|
| [SwatchBooker](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/adobe_act.py) (Python) | reads both lengths |
| [GIMP](https://github.com/GNOME/gimp/blob/b2325c1df8409e59c088482c5b2381e044aa0a29/app/core/gimppalette-load.c) (C) | reads the colours, not the tail |
| [Krita](https://github.com/KDE/krita/blob/dd8726dc78dcababb9ac6f884be5d8abd2db27a1/libs/pigment/resources/KoColorSet.cpp) (C++) | reads the colours, not the tail |
| [AsepriteSwatchExchange](https://github.com/behreajj/AsepriteSwatchExchange/blob/259cdba4936005e59d6103c0b196fea683c8ff28/aseSwatchIo.lua) (Lua) | reads and writes, inside Aseprite |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [adobe_act.py](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/adobe_act.py) of SwatchBooker
- Adobe's own file format specification for Photoshop describes the form. It was not opened for this page.

## Samples

None recorded yet.

## Original software

Adobe Photoshop.

## Related formats

- [Photoshop Color Swatches](../p/photoshop-color-swatches.md) and [Adobe Swatch Exchange](../a/adobe-swatch-exchange.md), palettes with names
- [Microsoft RIFF Palette](../m/microsoft-riff-palette.md) and [JASC palette](../j/jasc-palette.md), other plain palettes of the time

## Technical specification

### Colours

Each colour is three bytes: red, green, blue. The first colour is number 0.

### Tail of the longer form

| Offset | Size | Meaning |
|---|---|---|
| 768 | 2 | number of colours in use, high byte first |
| 770 | 2 | not certain; the Aseprite script names it as the number of the see-through colour, but doesn't use it |

SwatchBooker takes only as many colours as the tail says. GIMP and Krita read colours of three bytes until the file ends, so a tail gives them one colour too many.

## Open questions and notes

- The file doesn't say which colour space is meant. GIMP takes sRGB.
- Because there is no mark, a program can only judge by the length and the ending.
- Still to find: the two bytes at the end

## Sources

- Date: no source
- [adobe_act.py](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/adobe_act.py)
