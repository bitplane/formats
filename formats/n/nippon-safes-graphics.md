---
id: nippon-safes-graphics
name: "Nippon Safes Inc. graphics (Parallaction)"
also_known_as: []
kinds: ["raster", "game graphics, sprite or bitmap font", "animation", "document, catalogue or container"]
extensions: ["cnv", "dyn", "slide", "msk", "talk"]
mime_types: []
platforms: ["MS-DOS", "Amiga"]
developers: ["Dynabyte"]
first_released: "<=1992"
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

# Nippon Safes Inc. graphics (Parallaction)

Graphics of Nippon Safes Inc. (1992) by Dynabyte, the first game on the Parallaction engine. Backgrounds of the MS-DOS version carry the depth and the walkable floor in the top bits of each pixel. The Amiga version uses IFF ILBM pictures and sprites in bitplanes.

## How to recognise it

There are no marks. The pictures are in archives with a list of 384 names of 32 bytes each, which starts at 16 hex.

## Versions and variants

| Ending | Content |
|---|---|
| `.cnv`, `.talk` | sprites |
| `.dyn`, `.slide` | backgrounds, MS-DOS |
| `.msk` | walkable floor and layers, MS-DOS |
| `.bkgnd`, `.mask`, `.path` | the same three things, Amiga, as [ILBM](../i/ilbm.md) |
| `.pp`, `.dd` | Amiga files packed with PowerPacker |

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | shows them in the game |
| [scummvm-tools](https://github.com/scummvm/scummvm-tools) | takes the files out of the archives, but doesn't turn them into pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM: [`disk_ns.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/parallaction/disk_ns.cpp), for the archives and all pictures
- scummvm-tools: [`extract_parallaction.cpp`](https://github.com/scummvm/scummvm-tools/blob/bb4c90c16c7ae7b081f5acdc11f7ff00819ff9ce/engines/parallaction/extract_parallaction.cpp)

## Samples

None recorded yet.

## Original software

Nippon Safes Inc., for MS-DOS and Amiga.

## Related formats

- [The Big Red Adventure graphics (Parallaction)](../b/big-red-adventure-graphics.md), from the same engine

## Technical specification

### Archive

| Part | Usual | Small, Amiga |
|---|---|---|
| Names, 32 bytes each, from 16 hex | 384 | 180 |
| Sizes, 32 bits, big-endian | from 3016 hex | from 1696 hex |
| Data, one file after another | from 4000 hex | from 1966 hex |

### Sprites (`.cnv`)

One byte each for the number of frames, the width (a multiple of 8) and the height. On MS-DOS one byte per pixel follows. The data is plain when its size fits, and else packed by runs.

On the Amiga each frame has 5 bitplanes one after another. A frame can also start with `DLTA` and a 32-bit size, which doesn't count these 8 bytes. It then holds only the difference to the first frame. All numbers in it are big-endian. After the size come eight 32-bit places of data and eight 32-bit places of lists, of which the first five of each are used, one for each plane. The places are counted in words of 16 bits from right after the size. A list has pairs of 16-bit numbers and ends with FFFF hex: the first is a place in the plane, counted in words, the second is a number of words. That many words are taken from the data of the plane and combined by exclusive or with the plane, going down one row with each word.

### Backgrounds (`.dyn`, `.slide`)

| Size | Meaning |
|---|---|
| 96 | 32 colours, red, green and blue, 6 bits each |
| 4 | heights where the layers start |
| 36 | 6 colour cycles: timer, step and flags in 16 bits each, big-endian, then the first and last colour in a byte each |
| rest | 320×200 pixels, packed by runs |

A pixel has its colour in bits 0 to 4, its layer in bits 5 and 6, and bit 7 is set where one can walk.

**Runs:** a byte *n* from 0 to 127 is followed by *n* + 1 plain bytes. 128 does nothing. Above 128 the next byte is repeated 257 − *n* times. This is PackBits.

### Layers (`.msk`)

4 bytes with the heights of the layers, the walkable floor with 1 bit per pixel, then the layers with 2 bits per pixel. In both the left pixel is in the lowest bits.

### Amiga pictures

`.mask` files use the first 2 planes of a picture and `.path` files the first.

## Open questions and notes

- A comment in ScummVM gives bits 0 to 5 for the colour of a background pixel. The code uses 0 to 4.

## Sources

- Date: <https://en.wikipedia.org/wiki/Nippon_Safes_Inc.>
- [`disk_ns.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/parallaction/disk_ns.cpp)
- [`extract_parallaction.cpp`](https://github.com/scummvm/scummvm-tools/blob/bb4c90c16c7ae7b081f5acdc11f7ff00819ff9ce/engines/parallaction/extract_parallaction.cpp)
