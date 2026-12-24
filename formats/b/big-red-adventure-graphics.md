---
id: big-red-adventure-graphics
name: "The Big Red Adventure graphics (Parallaction)"
also_known_as: []
kinds: ["raster", "game graphics, sprite or bitmap font", "animation"]
extensions: ["bmp", "ras", "bkg", "ani", "tal", "win", "msk", "pth", "fnt"]
mime_types: []
platforms: ["MS-DOS", "Amiga"]
developers: ["Dynabyte"]
first_released: "<=1995"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# The Big Red Adventure graphics (Parallaction)

Graphics of The Big Red Adventure (1995) by Dynabyte, built on the Parallaction engine. The MS-DOS version has plain pictures with a header like a Sun raster file. The Amiga version has most pictures as IFF ILBM. The sprites are packed the same way in both.

## How to recognise it

The sprites have no mark. The first number is the number of frames, 16 bits, little-endian on MS-DOS and big-endian on the Amiga. A `.bmp` file of this game isn't a Windows bitmap.

## Versions and variants

| Ending | Content | MS-DOS | Amiga |
|---|---|---|---|
| `.bkg` `.ras` `.bmp` | pictures | plain, with palette | [ILBM](../i/ilbm.md) |
| `.ani` `.tal` `.win` | sprites | packed | packed |
| `.msk` | layers, 2 bits per pixel | plain | [ILBM](../i/ilbm.md) |
| `.pth` | where one can walk, 1 bit per pixel | plain | |
| `.fnt` | font | own layout | [Amiga bitmap font (strike)](../a/amiga-bitmap-font.md) |
| `.ap` | extra colours | | 3 bytes for each |
| `.ras_shdw` | shadow of a picture | | 1 bit per pixel |

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | shows them in the game |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM: [`disk_br.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/parallaction/disk_br.cpp) for the files, [`gfxbase.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/parallaction/gfxbase.cpp) for the packed sprites and [`font.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/parallaction/font.cpp) for the font

## Samples

None recorded yet.

## Original software

The Big Red Adventure, for MS-DOS and Amiga.

## Related formats

- [Nippon Safes Inc. graphics (Parallaction)](../n/nippon-safes-graphics.md), from the same engine

## Technical specification

### Pictures (MS-DOS)

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | skipped |
| 4 | 4 | width, big-endian; an odd width is rounded up |
| 8 | 4 | height, big-endian |
| 12 | 20 | skipped |
| 32 | 768 | 256 values of red, then 256 of green, then 256 of blue |
| 800 | | one byte per pixel, row by row |

This is the layout of an 8-bit [Sun Raster](../s/sun-raster.md) file with a palette. The program doesn't look at the signature, so whether the files have it isn't known from the source.

### Sprites

All numbers are little-endian on MS-DOS and big-endian on the Amiga. A 16-bit number of frames. Each frame has five 16-bit numbers: size of the data, x, y, width and height. On the Amiga the height is stored one too high. In the data the low half of a byte is the colour and the high half the number of pixels. If the number is 0, the next byte is the number. If that is 0 too, the rest of the row is filled.

### Layers and walkable parts (MS-DOS)

`.msk` has 2 bits per pixel and `.pth` has 1, with the left pixel in the highest bits.

### Font (MS-DOS)

One byte with the number of letters, a big-endian 32-bit height, and one byte with the width of each letter. The letters follow with one byte per pixel; 0 is clear.

### Amiga

The colours of an `.ap` file go in from colour 1. In a `.ras_shdw` file the rows are filled up to 16 bits, and 0 is clear. The things to carry are in one picture, 8 in a row, each 51×51 pixels.

## Open questions and notes

- One search found no other tool for this game.

## Sources

- Date: <https://en.wikipedia.org/wiki/The_Big_Red_Adventure>
- [`disk_br.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/parallaction/disk_br.cpp)
- [`gfxbase.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/parallaction/gfxbase.cpp)
- [`font.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/parallaction/font.cpp)
