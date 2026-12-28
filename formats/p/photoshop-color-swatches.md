---
id: photoshop-color-swatches
name: "Photoshop Color Swatches"
also_known_as: ["ACO", "Adobe Color Swatch"]
kinds: ["raster", "vector"]
extensions: ["aco"]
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

# Photoshop Color Swatches

A list of colours from the swatches window of Photoshop. The colours can be of several kinds, such as RGB, CMYK or Lab, and in the newer part they have names.

## How to recognise it

The first two bytes are 0 and 1, high byte first. There is no other mark. The length fits if it is at least 4 bytes plus 10 for each colour, with the number of colours in bytes 2 and 3.

## Versions and variants

| Version | Content |
|---|---|
| 1 | colours without names |
| 2 | colours with names; as a rule a second part behind a complete part of version 1 |
| 0 | SwatchBooker's source names this "Photoshop 6": as version 1, but with a name after each colour that has one byte for its length |

The same source allows for one spare byte after a part of version 1, which it saw in the Focoltone library of Photoshop 5.

## What opens it

| Program | What it does |
|---|---|
| [SwatchBooker](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/adobe_aco.py) (Python) | reads |
| [GIMP](https://github.com/GNOME/gimp/blob/b2325c1df8409e59c088482c5b2381e044aa0a29/app/core/gimppalette-load.c) (C) | reads version 1 |
| [Krita](https://github.com/KDE/krita/blob/dd8726dc78dcababb9ac6f884be5d8abd2db27a1/libs/pigment/resources/KoColorSet.cpp) (C++) | reads |
| [Scribus](https://github.com/scribusproject/scribus/blob/5aa8e710903e396cca7e3d6bd8326fe35d36c850/scribus/palettes/paletteloader_adobe_aco.cpp) (C++) | reads RGB, HSB, CMYK and gray |
| [UniConvertor](https://github.com/sk1-project/uniconvertor/blob/973d5b6f8fccce7e7bf9bc88e91bc80f9f9d9472/src/uc2/formats/aco/aco_model.py) (Python) | reads and writes |
| [AsepriteSwatchExchange](https://github.com/behreajj/AsepriteSwatchExchange/blob/259cdba4936005e59d6103c0b196fea683c8ff28/aseSwatchIo.lua) (Lua) | reads and writes, inside Aseprite |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [adobe_aco.py](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/adobe_aco.py) of SwatchBooker
- [paletteloader_adobe_aco.cpp](https://github.com/scribusproject/scribus/blob/5aa8e710903e396cca7e3d6bd8326fe35d36c850/scribus/palettes/paletteloader_adobe_aco.cpp) of Scribus
- Adobe's own file format specification for Photoshop describes the form. It was not opened for this page.

## Samples

None recorded yet.

## Original software

Adobe Photoshop.

## Related formats

- [Adobe Swatch Exchange](../a/adobe-swatch-exchange.md), the later form for several Adobe programs
- [Adobe Color Table](../a/adobe-color-table.md), a palette without names
- [Adobe Color Book](../a/adobe-color-book.md), for printed colour books
- [Photoshop Gradient](../p/photoshop-gradient.md), which uses the same colour kinds
- [Photoshop pattern (PAT)](../p/photoshop-pattern.md) and [Photoshop brush](../p/photoshop-brush.md), other sets for the same program

## Technical specification

All numbers have the high byte first.

### A part

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | version |
| 2 | 2 | number of colours |
| 4 | | the colours |

### A colour

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | kind of colour |
| 2 | 8 | four values of 2 bytes |

In version 2 a name follows: 4 bytes with the number of characters, counting the zero at the end, and then the characters in UTF-16, high byte first.

### Kinds of colour

| Kind | Colour | Values |
|---|---|---|
| 0 | RGB | red, green, blue from 0 to 65535 |
| 1 | HSB | hue, saturation, brightness from 0 to 65535 |
| 2 | CMYK | from 0 for full ink to 65535 for none |
| 7 | Lab | see below |
| 8 | gray | see below |
| 9 | CMYK, wider steps | from 0 for no ink to 10000 for full ink, as SwatchBooker reads it |

SwatchBooker has names for more kinds: 3 Pantone, 4 Focoltone, 5 Trumatch, 6 Toyo, 10 HKS, 11 DIC, 12 TotalInk, 13 MonitorRGB, 14 Duotone, 15 Opacity. For these it takes the values as up to 7 letters of text and one more byte, and has no colour to show.

### Where the readers disagree

- **Lab.** SwatchBooker and UniConvertor take the lightness from 0 to 10000, and a and b in hundredths with a sign. GIMP divides the first by 10000 and the others by 25500 for its own scale of 0 to 1. Krita takes the third value as the lightness and the first as b.
- **Gray.** SwatchBooker and GIMP take the first value as ink, 10000 for black. Krita and UniConvertor take it as brightness. Scribus reads the fourth value and not the first.
- **Kind 9.** GIMP turns the values round, so that 0 is full ink. It notes in a comment that the kind is missing from Adobe's description.

## Open questions and notes

- UniConvertor writes both parts. It also reads a file that starts with version 2.
- Scribus only uses the second part if it holds as many colours as the first.
- GIMP reads the first part and stops. Its code for names in a file that starts with version 2 moves to a place counted from the start of the file and can't work beyond the first colour, as far as the source shows.
- The Aseprite script moves on by one character more than the length says. That is right only if the zero at the end isn't counted.
- Still to find: the scale of Lab and gray values

## Sources

- Date: no source
- [adobe_aco.py](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/adobe_aco.py)
- [paletteloader_adobe_aco.cpp](https://github.com/scribusproject/scribus/blob/5aa8e710903e396cca7e3d6bd8326fe35d36c850/scribus/palettes/paletteloader_adobe_aco.cpp)
