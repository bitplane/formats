---
id: sith-engine-bm
name: "Sith engine bitmap (BM)"
also_known_as: []
kinds: ["texture"]
extensions: ["bm", "zbm"]
mime_types: []
platforms: ["Windows"]
developers: ["LucasArts"]
first_released: "1997"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software"]
---

# Sith engine bitmap (BM)

Pictures from the Sith engine, used in the game Star Wars Jedi Knight: Dark Forces II of 1997. The engine loads them as plain bitmaps, separately from the [MAT textures](../s/sith-engine-mat.md) of its 3D objects.

## How to recognise it

Begins `42 4D 20 20 46 00 00 00` (`BM`, two spaces and the number 70). The extension is `.bm`; TrID also gives `.zbm`.

## Versions and variants

The number 70 after the name is the version. OpenJKDF2 refuses any other. TrID says that a file can hold depth values (Z-buffer) with the picture.

## What opens it

| Program | What it does |
|---|---|
| [OpenJKDF2](https://github.com/shinyquagsire23/OpenJKDF2) (C) | a free rewrite of the game engine; reads the files and has code for writing them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found from the maker.

- [OpenJKDF2: `stdBitmap.c`](https://github.com/shinyquagsire23/OpenJKDF2/blob/master/src/General/stdBitmap.c) and [`stdBitmap.h`](https://github.com/shinyquagsire23/OpenJKDF2/blob/master/src/General/stdBitmap.h): the header and the reader

## Samples

The files are part of the game.

## Original software

None found yet.

## Related formats

- [Sith engine MAT](../s/sith-engine-mat.md): the textures of the same engine
- [BMP](../b/bmp.md): also begins `BM`, but is not related
- [Dark Forces BM](../d/dark-forces-bm.md): the format of the first game

## Technical specification

From OpenJKDF2. Low byte first; every field has 4 bytes.

| Offset | Field |
|---|---|
| 0 | `BM` and two spaces |
| 4 | version, 70 |
| 12 | flags: 1 for a transparent colour, 2 for a palette |
| 16 | number of pictures |
| 20, 24 | position, x and y |
| 28 | the transparent colour |
| 32 | pixel format, starting with a flag for 16-bit colour and the number of bits per pixel |

The header has 128 bytes. Each picture then has its width and height, 4 bytes each, and its pixels, row after row and not packed. If the palette flag is set, 768 bytes at the end hold 256 colours.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Star_Wars_Jedi_Knight:_Dark_Forces_II>
- [OpenJKDF2: `stdBitmap.c`](https://github.com/shinyquagsire23/OpenJKDF2/blob/master/src/General/stdBitmap.c)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Sith Engine (Z-buffer) bitmap)
