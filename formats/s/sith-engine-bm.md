---
id: sith-engine-bm
name: "Sith engine bitmap (BM)"
also_known_as: ["Grim Fandango BM", "ZBM"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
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
needs: ["samples"]
---

# Sith engine bitmap (BM)

Pictures from the Sith engine, used in the game Star Wars Jedi Knight: Dark Forces II of 1997. The engine loads them as plain bitmaps, separately from the [MAT textures](../s/sith-engine-mat.md) of its 3D objects. LucasArts used the format again in Grim Fandango (1998), with packed pixels, for the backgrounds and for pictures that hold the depth of each point.

## How to recognise it

Begins `42 4D 20 20 46 00 00 00` (`BM`, two spaces and the number 70). The extension is `.bm`; TrID also gives `.zbm`.

## Versions and variants

The number 70 after the name is the version. OpenJKDF2 refuses any other. Grim Fandango has the same number.

- **Jedi Knight:** pixels not packed, with 8 or 16 bits.
- **Grim Fandango:** 16 bits a pixel, packed or not. `.zbm` files have the pixel format 5 and hold the depth of each point instead of a colour. TrID knows them as "Z-buffer" bitmaps.

The [backgrounds of Escape from Monkey Island](../m/monkey-island-4-til.md) have the same header inside another file.

## What opens it

| Program | What it does |
|---|---|
| [OpenJKDF2](https://github.com/shinyquagsire23/OpenJKDF2) (C) | a free rewrite of the game engine; reads the files and has code for writing them |
| [ScummVM](https://www.scummvm.org/) | plays Grim Fandango from its original files, with colour and depth pictures |
| [scummvm-tools](https://github.com/scummvm/scummvm-tools) | `bm2bmp` turns Grim Fandango's files into BMP |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found from the maker.

- [OpenJKDF2: `stdBitmap.c`](https://github.com/shinyquagsire23/OpenJKDF2/blob/11bc28af8353baa160cbf2947700b4ab552a2af1/src/General/stdBitmap.c) and [`stdBitmap.h`](https://github.com/shinyquagsire23/OpenJKDF2/blob/11bc28af8353baa160cbf2947700b4ab552a2af1/src/General/stdBitmap.h): the header and the reader
- ScummVM: [`bitmap.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/grim/bitmap.cpp), functions `loadGrimBm` and `decompress_codec3`
- scummvm-tools: [`bm2bmp.cpp`](https://github.com/scummvm/scummvm-tools/blob/bb4c90c16c7ae7b081f5acdc11f7ff00819ff9ce/engines/grim/bm2bmp.cpp)

## Samples

The files are part of the game.

## Original software

Star Wars Jedi Knight: Dark Forces II (Windows, 1997) and Grim Fandango (Windows, 1998).

## Related formats

- [Sith engine MAT](../s/sith-engine-mat.md): the textures of the same engine
- [BMP](../b/bmp.md): also begins `BM`, but is not related
- [Dark Forces BM](../d/dark-forces-bm.md): the format of the first game

## Technical specification

From OpenJKDF2 and ScummVM. Low byte first; every field has 4 bytes.

| Offset | Field |
|---|---|
| 0 | `BM` and two spaces |
| 4 | version, 70 |
| 8 | packing: 0 for none, 3 for the packing below (ScummVM) |
| 12 | flags: 1 for a transparent colour, 2 for a palette |
| 16 | number of pictures |
| 20, 24 | position, x and y |
| 28 | the transparent colour |
| 32 | pixel format: OpenJKDF2 reads it as a flag for 16-bit colour; in Grim Fandango 1 is a picture and 5 depth |
| 36 | bits per pixel |
| 40 to 63 | number of bits and position of red, green and blue |

The header has 128 bytes. Each picture then has its width and height, 4 bytes each, and its pixels, row after row. If the palette flag is set, 768 bytes at the end hold 256 colours.

ScummVM doesn't use the fields for red, green and blue, since they are wrong in some files. It takes all pixels of Grim Fandango as 5 bits red, 6 green and 5 blue, with blue in the lowest bits.

**Packing 3.** After width and height comes the packed size, 4 bytes, and then the data. Control bits come from 16-bit numbers, lowest bit first. The first number opens the data, and the next one is read as soon as the last bit is used.

| Bits | What follows |
|---|---|
| 1 | one plain byte |
| 0, 0 and two more bits | the two bits, high one first, plus 3 are the length; one byte gives the distance back, 256 − byte |
| 0, 1 | two bytes: the first has the low 8 bits of a 12-bit number and the upper half of the second its high 4 bits, and the distance is 4096 minus that; the lower half of the second plus 3 is the length. If that half is 0, one more byte plus 1 is the length, and if that byte is 0 the data end |

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Star_Wars_Jedi_Knight:_Dark_Forces_II>
- [OpenJKDF2: `stdBitmap.c`](https://github.com/shinyquagsire23/OpenJKDF2/blob/11bc28af8353baa160cbf2947700b4ab552a2af1/src/General/stdBitmap.c)
- [ScummVM: `bitmap.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/grim/bitmap.cpp)
- Grim Fandango's year: <https://wiki.scummvm.org/index.php/Grim_Fandango>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Sith Engine (Z-buffer) bitmap)
