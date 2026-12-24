---
id: jasc-palette
name: "JASC palette"
also_known_as: ["PAL", "Paint Shop Pro palette"]
kinds: ["raster"]
extensions: ["pal"]
mime_types: []
platforms: ["Windows"]
developers: ["Jasc Software"]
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
needs: ["samples", "date", "a description from the maker"]
---

# JASC palette

A palette as plain text, from the paint program Paint Shop Pro.

## How to recognise it

The first line is `JASC-PAL` and the second `0100`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GIMP](https://github.com/GNOME/gimp/blob/b2325c1df8409e59c088482c5b2381e044aa0a29/app/core/gimppalette-load.c) (C) | reads |
| [Krita](https://github.com/KDE/krita/blob/dd8726dc78dcababb9ac6f884be5d8abd2db27a1/libs/pigment/resources/KoColorSet.cpp) (C++) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [gimppalette-load.c](https://github.com/GNOME/gimp/blob/b2325c1df8409e59c088482c5b2381e044aa0a29/app/core/gimppalette-load.c) of GIMP
- [KoColorSet.cpp](https://github.com/KDE/krita/blob/dd8726dc78dcababb9ac6f884be5d8abd2db27a1/libs/pigment/resources/KoColorSet.cpp) of Krita

## Samples

None recorded yet.

## Original software

Paint Shop Pro of Jasc Software.

## Related formats

- [PaintShop Pro](../p/paintshop-pro.md), the program's picture format
- [Microsoft RIFF Palette](../m/microsoft-riff-palette.md), the other common palette with this ending
- [GIMP palette](../g/gimp-palette.md) and [HSI PAL (Image Alchemy)](../h/hsi-pal.md), other palettes as text

## Technical specification

| Line | Content |
|---|---|
| 1 | `JASC-PAL` |
| 2 | `0100` |
| 3 | number of colours |
| 4 and on | red, green and blue from 0 to 255, parted by a blank |

Lines end with the bytes 13 and 10. The first three lines have a fixed form, so the number of colours always starts at byte 16.

There are no names.

## Open questions and notes

- GIMP goes to byte 16 without looking at the first two lines and only parts lines at the bytes 13 and 10. Krita checks both lines and takes tabs as well as blanks.

## Sources

- Date: no source
- [gimppalette-load.c](https://github.com/GNOME/gimp/blob/b2325c1df8409e59c088482c5b2381e044aa0a29/app/core/gimppalette-load.c)
- [KoColorSet.cpp](https://github.com/KDE/krita/blob/dd8726dc78dcababb9ac6f884be5d8abd2db27a1/libs/pigment/resources/KoColorSet.cpp)
