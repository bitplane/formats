---
id: microsoft-riff-palette
name: "Microsoft RIFF Palette"
also_known_as: ["PAL", "RIFF PAL"]
kinds: ["raster"]
extensions: ["pal"]
mime_types: []
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: ["fmt/624"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "date", "documentation", "specification"]
---

# Microsoft RIFF Palette

A list of up to 256 colours or more in the RIFF container of Windows, the one that sound files (WAV) also use.

## How to recognise it

The first four bytes are `RIFF`, and bytes 8 to 11 are `PAL` and a blank.

Other palettes with the ending `.pal` begin with `JASC-PAL` ([JASC palette](../j/jasc-palette.md)) or have no mark at all.

## Versions and variants

| At byte 12 | Form |
|---|---|
| `data` | simple: only the colours |
| `plth` | extended: a head with more fields first |

## What opens it

| Program | What it does |
|---|---|
| [SwatchBooker](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/riff_pal.py) (Python) | reads |
| [GIMP](https://github.com/GNOME/gimp/blob/b2325c1df8409e59c088482c5b2381e044aa0a29/app/core/gimppalette-load.c) (C) | reads, but see below |
| [Krita](https://github.com/KDE/krita/blob/dd8726dc78dcababb9ac6f884be5d8abd2db27a1/libs/pigment/resources/KoColorSet.cpp) (C++) | reads, but see below |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [riff_pal.py](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/riff_pal.py) of SwatchBooker
- [RIFF Palette File](http://justsolve.archiveteam.org/wiki/RIFF_Palette_File) at Just Solve the File Format Problem

## Samples

None recorded yet.

## Original software

Windows.

## Related formats

- [JASC palette](../j/jasc-palette.md), [Adobe Color Table](../a/adobe-color-table.md) and [HSI PAL (Image Alchemy)](../h/hsi-pal.md), other simple palettes
- [BMP](../b/bmp.md), whose palette also has four bytes for each colour, in another order

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `RIFF` |
| 4 | 4 | length of all that follows |
| 8 | 4 | `PAL ` |
| 12 | 4 | `data` |
| 16 | 4 | length of this part |
| 20 | 2 | version |
| 22 | 2 | number of colours |
| 24 | | the colours |

Each colour has four bytes: red, green, blue and a byte of flags.

As in every RIFF file other parts can come before `data`. Each has four letters and a length, so a reader can step over it. SwatchBooker does that.

## Open questions and notes

- GIMP starts to read at byte 28. In the simple form that would leave out the first colour.
- Krita has a head of fixed length and takes the number of colours with the high byte first. A small number then becomes a large one, and the reader stops only at the end of the file.
- Still to find: the extended form

## Sources

- Date: no source
- [riff_pal.py](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/riff_pal.py)
- [RIFF Palette File](http://justsolve.archiveteam.org/wiki/RIFF_Palette_File)
