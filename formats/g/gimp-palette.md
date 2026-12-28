---
id: gimp-palette
name: "GIMP palette"
also_known_as: ["GPL"]
kinds: ["raster", "vector"]
extensions: ["gpl"]
mime_types: ["application/x-gimp-palette"]
platforms: ["Linux", "Windows", "macOS"]
developers: ["GIMP"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["text/gimpPalette"]
opened_by: "original software"
status: researched
needs: ["date"]
---

# GIMP palette

A palette as plain text, from the picture program GIMP. Many other programs read it, because it is so simple. Colours can have names.

## How to recognise it

The first line begins with `GIMP Palette`.

## Versions and variants

In the older form the colours follow right after the first line. The newer one has lines for the name and the number of columns in between.

## What opens it

| Program | What it does |
|---|---|
| [GIMP](https://github.com/GNOME/gimp/blob/b2325c1df8409e59c088482c5b2381e044aa0a29/app/core/gimppalette-load.c) (C) | reads and writes |
| [Krita](https://github.com/KDE/krita/blob/dd8726dc78dcababb9ac6f884be5d8abd2db27a1/libs/pigment/resources/KoColorSet.cpp) (C++) | reads and writes |
| [LibreOffice](https://github.com/LibreOffice/core/blob/3522c0c1d1b0d1ef3ab59d1e3b5622731611688c/svx/source/tbxctrls/Palette.cxx) (C++) | reads |
| [Scribus](https://github.com/scribusproject/scribus/blob/5aa8e710903e396cca7e3d6bd8326fe35d36c850/scribus/util_color.cpp) (C++) | reads |
| [SwatchBooker](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/gimp_gpl.py) (Python) | reads and writes |
| [UniConvertor](https://github.com/sk1-project/uniconvertor/blob/973d5b6f8fccce7e7bf9bc88e91bc80f9f9d9472/src/uc2/formats/gpl/gpl_filters.py) (Python) | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [gimppalette-load.c](https://github.com/GNOME/gimp/blob/b2325c1df8409e59c088482c5b2381e044aa0a29/app/core/gimppalette-load.c) and [gimppalette-save.c](https://github.com/GNOME/gimp/blob/b2325c1df8409e59c088482c5b2381e044aa0a29/app/core/gimppalette-save.c) of GIMP
- [GIMP Palette](http://justsolve.archiveteam.org/wiki/GIMP_Palette) at Just Solve the File Format Problem

## Samples

- [Palettes that come with GIMP](https://github.com/GNOME/gimp/tree/b2325c1df8409e59c088482c5b2381e044aa0a29/data/palettes): 40 `.gpl` files, such as `Bears.gpl`

## Original software

GIMP.

## Related formats

- [GIMP gradient](../g/gimp-gradient.md), [GIMP Brush](../g/gimp-brush.md), [GIMP Animated Brush](../g/gimp-animated-brush.md) and [GIMP Pattern](../g/gimp-pattern.md), other sets for GIMP
- [XCF](../x/xcf.md), the program's picture format
- [Krita palette](../k/krita-palette.md), a richer palette
- [JASC palette](../j/jasc-palette.md), another palette as text

## Technical specification

| Line | Content |
|---|---|
| 1 | `GIMP Palette` |
| 2 | `Name: ` and the name, in UTF-8; may be missing |
| 3 | `Columns: ` and a number from 0 to 256; only after a name, may be missing |
| others | a colour, or a remark after `#` |

A colour is red, green and blue from 0 to 255 in decimal, parted by blanks. The name comes after them. GIMP writes the numbers three places wide and a tab before the name.

Scribus and SwatchBooker take the name `Untitled` as no name.

## Open questions and notes

- The number of columns is only for showing the palette. SwatchBooker's source says that GIMP 2.6 stopped at 64.
- The values have no colour space with them. GIMP takes them as sRGB. A remark in its source plans a second version that can store any space.

## Sources

- Date: no source
- [gimppalette-load.c](https://github.com/GNOME/gimp/blob/b2325c1df8409e59c088482c5b2381e044aa0a29/app/core/gimppalette-load.c)
- [gimppalette-save.c](https://github.com/GNOME/gimp/blob/b2325c1df8409e59c088482c5b2381e044aa0a29/app/core/gimppalette-save.c)
- [GIMP Palette](http://justsolve.archiveteam.org/wiki/GIMP_Palette)
