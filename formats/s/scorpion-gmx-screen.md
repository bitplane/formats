---
id: scorpion-gmx-screen
name: "Scorpion GMX screen"
also_known_as: ["GMX 640×200", "GMX 160×200"]
kinds: ["raster"]
extensions: ["c"]
mime_types: []
platforms: ["Scorpion ZS 256"]
developers: []
first_released: ">=1998"
date_basis: "sourced limit: the year the computer came out"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# Scorpion GMX screen

Pictures for the GMX card (Graphic Memory eXpander, 1998) of the Scorpion ZS 256, a clone of the ZX Spectrum. The card adds a screen of 640 × 200 pixels in which every group of eight pixels has its own two colours. There are two kinds of file: a full screen, and a coarser one that has only colours.

## How to recognise it

- The small kind starts with `47 4D 58 0F` (`GMX` and the byte 15) and has 16,128 bytes.
- The full screen has no signature. It has exactly 32,768 bytes and the ending `.c`, so it can be mistaken for the source of a C program.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| 640 × 200 | pixels and colours, 32,768 bytes | [SpectraLab's guide](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/ZX_SPECTRUM_GRAPHICS_GUIDE.md) |
| 160 × 200 | colours only, 16,128 bytes | [SpectraLab's guide](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/ZX_SPECTRUM_GRAPHICS_GUIDE.md) |

## What opens it

| Program | What it does |
|---|---|
| SpectraLab | reads and writes both kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [SpectraLab: ZX Spectrum Graphics Format Reference](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/ZX_SPECTRUM_GRAPHICS_GUIDE.md): both layouts with formulas
- [SpectraLab's viewer](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/js/screen_viewer.js): the sizes and the test for each kind
- [unreal-ng: ZS Scorpion + GMX](https://github.com/alfishe/unreal-ng/blob/9641b56f95b11936f1d6771e58b91d56dd42bfb7/.recipe/machines/gmx.md): the card's screen mode in an emulator. The repository has files for AI tools (`AGENTS.md`)

## Samples

- [Examples in SpectraLab's repository](https://github.com/Bedazzle/SpectraLab/tree/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/examples/gmx)

## Original software

Not found. archive.org was searched, titles and full text, for the computer and its card, without a result. The old address of the maker, scorpion.ru, is for sale today.

## Related formats

- [SCR (ZX Spectrum)](../s/scr-zx-spectrum.md): the normal screen of the computer
- [Multicolor (ZX Spectrum)](../m/multicolor.md): also has a colour byte for every eight pixels, with half the pixels on each row
- [STL (ZX Spectrum)](../s/stl-zx-spectrum.md): the same trick of making blocks from colours alone
- [SpecSCII text stream](../s/specscii-text-stream.md): another ZX Spectrum picture with the ending `.C`

## Technical specification

There are no numbers of more than one byte. Rows go from top to bottom, 80 bytes each, in plain order and not in the mixed order of the ZX Spectrum's own screen.

### 640 × 200

| Offset | Size | Content |
| --- | --- | --- |
| 0 | 16,000 | pixels, 1 bit each; the highest bit is the left pixel |
| 16,000 | 384 | zero |
| 16,384 | 16,000 | colours, one byte for each 8 × 1 pixels |
| 32,384 | 384 | zero |

A colour byte is the one of the ZX Spectrum: bits 0–2 are the colour of the set pixels (ink), bits 3–5 the colour of the others (paper), bit 6 makes both bright, and bit 7 makes them swap places in turn (flash).

A pixel is half as wide as it is high. SpectraLab draws every row twice.

### 160 × 200

| Offset | Size | Content |
| --- | --- | --- |
| 0 | 4 | `GMX`, 15 |
| 4 | 124 | zero |
| 128 | 16,000 | colours, 80 for each row |

The pixels aren't stored: each group of eight is `0F`, so its left half has the paper colour and its right half the ink colour. That gives 160 blocks for each row, each four of the narrow pixels wide.

## Open questions and notes

- SpectraLab's guide puts the second gap of the big file at 32,000 with 768 bytes. That doesn't fit its own table, because the colours run up to 32,384. Its code counts 384 bytes.
- The emulator's notes say that the card shows 80 bytes for each line from one memory page and takes the colours from the same place in another page. That fits the order in the file.
- Who chose the `.c` ending and the `GMX` header isn't known. The date is the year that unreal-ng's notes give for the card.

## Sources

- [SpectraLab: ZX Spectrum Graphics Format Reference](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/ZX_SPECTRUM_GRAPHICS_GUIDE.md)
- [SpectraLab's viewer](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/js/screen_viewer.js)
- [unreal-ng: ZS Scorpion + GMX](https://github.com/alfishe/unreal-ng/blob/9641b56f95b11936f1d6771e58b91d56dd42bfb7/.recipe/machines/gmx.md)
