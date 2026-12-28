---
id: adobe-color-book
name: "Adobe Color Book"
also_known_as: ["ACB"]
kinds: ["raster", "vector"]
extensions: ["acb"]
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
needs: ["samples", "date", "documentation"]
---

# Adobe Color Book

A printed colour book, such as those of Pantone or HKS, as a file for Photoshop. It holds the colours page by page with names and codes, and the text to put before and after each name.

## How to recognise it

The first four bytes are `8BCB`, followed by 0 and 1.

AutoCAD's colour books have the same ending but are XML text; see [AutoCAD Color Book](../a/autocad-color-book.md).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [acb](https://github.com/atesgoral/acb/blob/b84b2a6700c8409bd0a5e68c7ab2c3bbb7fec369/src/decoder.ts) (TypeScript) | reads and writes |
| [SwatchBooker](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/adobe_acb.py) (Python) | reads |
| [Scribus](https://github.com/scribusproject/scribus/blob/5aa8e710903e396cca7e3d6bd8326fe35d36c850/scribus/palettes/paletteloader_adobe_acb.cpp) (C++) | reads |
| [GIMP](https://github.com/GNOME/gimp/blob/b2325c1df8409e59c088482c5b2381e044aa0a29/app/core/gimppalette-load.c) (C) | reads |
| [Krita](https://github.com/KDE/krita/blob/dd8726dc78dcababb9ac6f884be5d8abd2db27a1/libs/pigment/resources/KoColorSet.cpp) (C++) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [decoder.ts](https://github.com/atesgoral/acb/blob/b84b2a6700c8409bd0a5e68c7ab2c3bbb7fec369/src/decoder.ts) and [conversion.ts](https://github.com/atesgoral/acb/blob/b84b2a6700c8409bd0a5e68c7ab2c3bbb7fec369/src/conversion.ts) of the acb library
- [adobe_acb.py](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/adobe_acb.py) of SwatchBooker
- Adobe's own file format specification for Photoshop describes the form. It was not opened for this page.

## Samples

None recorded yet.

## Original software

Adobe Photoshop.

## Related formats

- [Photoshop Color Swatches](../p/photoshop-color-swatches.md) and [Adobe Swatch Exchange](../a/adobe-swatch-exchange.md), palettes of the same maker
- [ASCII and Binary Color Format](../a/ascii-binary-color-format.md), colour books as text or in a short binary form
- [AutoCAD Color Book](../a/autocad-color-book.md), another format with the same ending

## Technical specification

All numbers have the high byte first. A text is 4 bytes with the number of characters and then the characters in UTF-16, high byte first.

### Head

| Size | Meaning |
|---|---|
| 4 | `8BCB` |
| 2 | version, 1 |
| 2 | number of the book |
| | title, as text |
| | words before each name, as text |
| | words after each name, as text |
| | description, as text |
| 2 | number of colours |
| 2 | colours on a page |
| 2 | place on the page of the colour that stands for the page |
| 2 | kind of colour: 0 RGB, 2 CMYK, 7 Lab |

A text may begin with `$$$/`, a key and `=`; then only the part after the equals sign counts. SwatchBooker turns `^C` into the copyright sign and `^R` into the sign for a registered mark.

### A colour

| Size | Meaning |
|---|---|
| | name, as text |
| 6 | short code in ASCII, filled with blanks |
| 3 or 4 | the values, one byte each; four for CMYK |

| Kind | Values |
|---|---|
| RGB | 0 to 255 |
| CMYK | 255 for no ink, 0 for full ink |
| Lab | lightness times 255 divided by 100; a and b with 128 added |

An entry with an empty name and only zeros is an empty place on the page.

### End

After the colours come 8 letters. In books of spot colours they are `spflspot`.

### Numbers of books

Scribus has a list of the numbers and gives some books a better title from it.

| Number | Book |
|---|---|
| 3000 | ANPA |
| 3001 | Focoltone |
| 3002, 3005 | Pantone coated, uncoated |
| 3003, 3004 | Pantone process, ProSlim |
| 3006 | Toyo |
| 3007 | Trumatch |
| 3008 to 3011 | HKS E, K, N, Z |
| 3012 | DIC |
| 3020, 3021 | Pantone pastel, coated and uncoated |
| 3022 | Pantone metallic |

## Open questions and notes

- Krita copies the CMYK bytes without turning them round. The acb library and SwatchBooker do turn them.
- The acb library expects `spflspot` in Lab books and something else in all others.
- Scribus puts a blank between the words before and the name. SwatchBooker doesn't.
- No colour values of printed books are given here.

## Sources

- Date: no source
- [decoder.ts](https://github.com/atesgoral/acb/blob/b84b2a6700c8409bd0a5e68c7ab2c3bbb7fec369/src/decoder.ts)
- [conversion.ts](https://github.com/atesgoral/acb/blob/b84b2a6700c8409bd0a5e68c7ab2c3bbb7fec369/src/conversion.ts)
- [adobe_acb.py](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/adobe_acb.py)
