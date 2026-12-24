---
id: the-immortal-graphics
name: "The Immortal graphics"
also_known_as: ["The Immortal SPR sprite", "CMP0"]
kinds: ["raster", "animation", "game graphics, sprite or bitmap font"]
extensions: ["spr", "bm", "unv", "cnm"]
mime_types: []
platforms: ["Apple IIGS"]
developers: ["Will Harvey", "Electronic Arts"]
first_released: "<=1990"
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

# The Immortal graphics

The sprites, tiles and screens of The Immortal, a game by Will Harvey for Electronic Arts, in its first version for the Apple IIGS. All have 16 colours, and most files are packed.

## How to recognise it

Packed files have the letters `CMP0` at offset 8, with the top bit of each byte set or not. The packed data starts at offset 12. Unpacked files have no signature.

## Versions and variants

| File | What it holds |
|---|---|
| `.SPR` | sprites, and the font |
| `WINDOWS.BM` | a full screen with the frames of windows |
| `MAZE….UNV` | map and tiles of a level |
| `MAZE….CNM` | a list of numbers that goes with the map |

Versions for other computers were not looked into.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | reads the files of the Apple IIGS version |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM: [`sprites.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/immortal/sprites.cpp), [`compression.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/immortal/compression.cpp), [`drawChr.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/immortal/drawChr.cpp) and [`kernal.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/immortal/kernal.cpp)
- [Sprite Art](https://blogs.scummvm.org/quote58/?p=180), a post by the author of that code on how the sprites are stored and drawn

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers are little-endian.

### Packing

| Offset | Size | Meaning |
|---|---|---|
| 0 | 6 | not used by the reader |
| 6 | 2 | packed length plus 4 |
| 8 | 4 | `CMP0`, compared without the top bits |
| 12 | | packed data |

It is LZW with codes of 12 bits, two in every 3 bytes. The first is the first byte and the low 4 bits of the second, the other one the high 4 bits of the second and the third byte. Codes below 256 are single bytes.

New codes are not given out in order. Each new string is a pair: the code *c* before it and its last byte *k*. Its place in the table of 4,096 is found like this:

1. Start with *k*. Shift it left by 3 and combine with *k* by exclusive or. Shift the result left by 1 and combine it with *k*, then with *c*. If the place is below 256, add 256.
2. If the place is free, use it.
3. If not, follow the links from there. If the same pair is found, nothing is added. At the end of the links, take the highest free place, searching down from 4,095, and link to it.
4. If no place is free, the whole table is emptied and the pair is not added.

A code whose place is still empty means the string before, with its own first byte added.

### Sprites (SPR)

The file starts with records of 8 bytes: 2 for the offset of a list of frames, 2 for the number of frames, and 4 that the program fills in when it runs. The list has 2 bytes for the offset of each frame. A frame is:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | x offset |
| 2 | 2 | y offset |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | | rows |

Each row starts with 2 bytes for the start, signed, and 2 bytes for the number of bytes. The start is counted in bytes of two pixels, from the place in this row that is right below the end of the pixels of the row before. For the first row it is counted from the left edge. The pixels are 4 bits each, high half first. 0 is clear. In `FONT.SPR` the number of the frame is the character code.

### Screens and tiles

`WINDOWS.BM` is 320 × 200 pixels of 4 bits, high half first.

A `.UNV` file has at offset `20` (hexadecimal) half the width, the height, and a flag for animation, 2 bytes each. The packed data starts at `26`. If the flag is set, the 2-byte number at `2C` is added to that. It has no header of 12 bytes as above and goes to the end of the file. Unpacked, it starts with the map, 2 bytes for each cell with the number of a tile. The map has width ÷ 64 by height ÷ 32 cells. Then come the tiles: 64 × 32 pixels, 1,024 bytes each, row by row.

The palettes are not in these files but in the program: four with 16 colours each, 2 bytes for a colour with 4 bits each for red, green and blue.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/The_Immortal_%28video_game%29> (November 1990)
- [`sprites.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/immortal/sprites.cpp)
- [`compression.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/immortal/compression.cpp)
- [`drawChr.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/immortal/drawChr.cpp)
- [`kernal.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/immortal/kernal.cpp)
- [Sprite Art](https://blogs.scummvm.org/quote58/?p=180)
