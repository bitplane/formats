---
id: qd-engine-qda
name: "qdEngine animation (QDA)"
also_known_as: ["QD Engine sprite", "QDA"]
kinds: ["raster", "animation", "game graphics, sprite or bitmap font"]
extensions: ["qda"]
mime_types: []
platforms: ["Windows"]
developers: ["K-D Lab"]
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
needs: ["date", "samples", "documentation"]
---

# qdEngine animation (QDA)

The animations and pictures of games made with qdEngine, the adventure game engine of the Russian studio K-D Lab. The Pilot Brothers games in 3D use it. A file holds a row of frames with their times, in 16, 24 or 32 bits a pixel. Later versions can cut the frames into tiles of 16×16 pixels, and store each different tile once.

## How to recognise it

There is no signature. The file starts with a version number, seen from 100 to 106, then width and height, all as 32-bit little-endian numbers. The ending is also used by Quadruple D, an archive format of Delphi programmers, which has nothing to do with this one.

## Versions and variants

| Version | What it brings |
|---|---|
| before 101 | sprites have only a flag for alpha |
| 101 | flags and a packing flag for each sprite |
| 102 | alpha is stored with each pixel, before that in a plane of its own |
| 103 | copies of the frames at other scales |
| 104 | tiles |
| 105 | tiles with scales |
| 106 | tiled frames can differ in size |

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays the games that use the engine |
| [qdEngine](https://github.com/KD-lab-Open-Source/qdEngine) | the maker's own source code, released under the GPL |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- K-D Lab, qdEngine: [`qd_animation.cpp`](https://github.com/KD-lab-Open-Source/qdEngine/blob/9fe5fd18e21400176e53ce2adbd3e930f533ce7e/src/QD/Core/qdCore/qd_animation.cpp) and [`qd_sprite.cpp`](https://github.com/KD-lab-Open-Source/qdEngine/blob/9fe5fd18e21400176e53ce2adbd3e930f533ce7e/src/QD/Core/qdCore/qd_sprite.cpp), the original source
- ScummVM: [`qd_animation.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/qdengine/qdcore/qd_animation.cpp), [`qd_sprite.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/qdengine/qdcore/qd_sprite.cpp), [`gr_tile_animation.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/qdengine/system/graphics/gr_tile_animation.cpp), [`gr_tile_sprite.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/qdengine/system/graphics/gr_tile_sprite.cpp) and [`LZ77.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/qdengine/qdcore/util/LZ77.cpp)
- [QdEngine](https://wiki.scummvm.org/index.php/QdEngine) in the ScummVM wiki: the games that use it

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

All numbers are little-endian. Lengths of time and scales are 32-bit floating point numbers.

### Header

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | version |
| 4 | 4 | width |
| 8 | 4 | height |
| 12 | 4 | length of the animation, floating point |
| 16 | 4 | flags |
| 20 | 4 | number of frames |

Version 103 and later adds the number of scales (4 bytes). Version 104 and later adds a byte that says whether the frames are tiled.

Flags: 0x01 the animation refers to another one, 0x04 loop, 0x08 flip left to right, 0x10 flip top to bottom, 0x20 black background, 0x40 ignore alpha, 0x80 crop, 0x100 pack, 0x200 pack the tiles.

### Frames that are not tiled

The scales come first, 4 bytes each. Then all frames at full size, then all frames again for each scale. A frame is:

1. 4 bytes, skipped by the reader
2. start time and length, 4 bytes each
3. width and height of the sprite, 4 bytes each
4. width and height of the picture that is stored, 4 bytes each
5. x and y of that picture inside the sprite, 4 bytes each
6. pixel format, 4 bytes
7. length of a file name, 4 bytes, and the name
8. version 101 and later: flags (1 = has alpha), alpha flag and packing flag, 4 bytes each. Before that, only the alpha flag.
9. the pixels

| Format | Pixels |
|---|---|
| 0 | RGB 5-6-5 |
| 1 | ARGB 1-5-5-5 |
| 2 | RGB, 8 bits each |
| 3 | ARGB, 8 bits each |
| 4 | RGBA, 8 bits each |

Pixels without packing:

- Before version 102, 2, 3 or 4 bytes a pixel as the format says. If the alpha flag is set, a plane with one byte of alpha a pixel follows.
- From version 102, a 16-bit format with alpha takes 4 bytes a pixel: the colour, an unused byte and the alpha. Without alpha it takes 2. Format 2 takes 3 bytes, format 3 takes 4.

Bytes of the 24 and 32-bit formats are in the order blue, green, red, alpha. The engine's own import of TGA stores colours already multiplied by the alpha, and the alpha as 255 minus the value.

### Packed pixels

Four 32-bit counts: rows in the first table, rows in the second table, count bytes, pixels. The four blocks follow in that order: where each row starts in the count bytes (4 bytes a row), where it starts in the pixels (4 bytes a row), the count bytes, and the pixels at 4 bytes each.

A count byte is signed. If it is above zero, the next pixel is repeated that often. If it is below zero, that many pixels follow as they are. For a 16-bit format without alpha only the first 2 bytes of each pixel are used, for format 2 without alpha the first 3.

### Tiled frames

1. x and y, 4 bytes each
2. start time and length for each frame
3. number of frames, width and height of a frame, then width and height in tiles, 4 bytes each
4. packing, 4 bytes: 0 none, 1 run lengths, 2 LZ77
5. version 105 and later: number of scales, and the scales
6. version 106 and later: width and height of each frame, 4 bytes each
7. a count and the list of tile numbers, 4 bytes each: frame by frame, row by row. The frames at other scales follow, their size in pixels rounded and then rounded up to whole tiles.
8. a count and the list of places where each tile starts, counted in 32-bit words, with one more entry than there are tiles
9. a count and the tile data, in 32-bit words

A tile is 16×16 pixels of 32 bits.

- **Run lengths:** a 32-bit number. If 0x200 is set, the rest of it is a count of pixels that follow as they are. If not, it is how often the next pixel is repeated. The tile ends after 256 pixels.
- **LZ77:** the packed length in bytes, which counts the next 4 bytes too, and the unpacked length, 4 bytes each. Then a byte of flags for every eight items, lowest bit first. Flag 0 is a plain byte. Flag 1 is a 16-bit number: its low bits are the length, the other bits are the distance minus one. The length has 16 bits at first. Before each flag it is set again: it loses one bit when the output has reached 1 byte, another at 2, then at 4, 8 and so on, until 4 are left.

## Open questions and notes

- The first 4 bytes of a frame are skipped by both readers. Their meaning is not known here.
- One search for a description outside the two sources found none.

## Sources

- Date: no source
- [`qd_animation.cpp`](https://github.com/KD-lab-Open-Source/qdEngine/blob/9fe5fd18e21400176e53ce2adbd3e930f533ce7e/src/QD/Core/qdCore/qd_animation.cpp)
- [`qd_sprite.cpp`](https://github.com/KD-lab-Open-Source/qdEngine/blob/9fe5fd18e21400176e53ce2adbd3e930f533ce7e/src/QD/Core/qdCore/qd_sprite.cpp)
- [`qd_animation.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/qdengine/qdcore/qd_animation.cpp)
- [`qd_sprite.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/qdengine/qdcore/qd_sprite.cpp)
- [`gr_tile_animation.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/qdengine/system/graphics/gr_tile_animation.cpp)
- [`gr_tile_sprite.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/qdengine/system/graphics/gr_tile_sprite.cpp)
- [`LZ77.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/qdengine/qdcore/util/LZ77.cpp)
- [QdEngine](https://wiki.scummvm.org/index.php/QdEngine)
