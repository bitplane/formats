---
id: ultima-6-graphics
name: "Ultima VI graphics"
also_known_as: ["Ultima VI shape", "Ultima VI tiles", "Worlds of Ultima graphics"]
kinds: ["raster", "animation", "game graphics, sprite or bitmap font"]
extensions: ["vga", "shp", "bmp", "ch", "ptr", "lzc"]
mime_types: []
platforms: ["DOS"]
developers: ["Origin Systems"]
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
needs: ["date", "samples"]
---

# Ultima VI graphics

The tiles, shapes, portraits and letters of Ultima VI: The False Prophet, with 256 colours. The two games of the series Worlds of Ultima, Savage Empire and Martian Dreams, use the same kinds of file. Its `.BMP` files have nothing to do with the bitmaps of Windows.

## How to recognise it

There are no signatures. Packed files start with the unpacked size in 4 bytes, low byte first, followed by the 9-bit code 256: a `00` byte, then a byte with its lowest bit set.

## Versions and variants

| File | What it holds |
|---|---|
| `MAPTILES.VGA`, `OBJTILES.VGA` | the pixels of 2,048 tiles |
| `TILEINDX.VGA`, `MASKTYPE.VGA` | where each tile starts, and what is clear in it |
| `ANIMDATA`, `ANIMMASK.VGA` | animated tiles |
| `.SHP` | shapes, for the introduction and the end |
| `.BMP` | one picture |
| `U6MCGA.PTR` | mouse pointers |
| `PORTRAIT.A`, `.B`, `.Z` | faces, 56 × 64 pixels |
| `U6.CH` | letters |
| `U6PAL`, `PALETTES.INT` | palettes |
| `.LZC` | libraries of the two later games, some with pictures |

## What opens it

| Program | What it does |
|---|---|
| [Nuvie](https://github.com/nuvie/nuvie) | an open rebuild of the engine, for all three games |
| [ScummVM](https://www.scummvm.org/) | has Nuvie built in |
| [U6Edit](https://u6edit.sourceforge.net/help/graphics.html) | saves and loads letters, shapes, portraits, pointers and scenes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Nuvie: [description of the shapes](https://github.com/nuvie/nuvie/blob/759cc0c33bb1a555d6935976c467e52007c3aea1/docs/ultima6/u6shape.txt)
- [Ultima VI technical notes](https://www.oocities.org/nodling/ultima/text/ultima6/u6tech.txt) by nodling, 2001: tiles, masks, pointers, portraits, palettes
- [Notes on Ultima VI](https://3e8.org/pub/ultima6/u6notes.txt): the flags of the tiles
- ScummVM: [`u6_shape.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/nuvie/files/u6_shape.cpp), [`u6_lzw.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/nuvie/files/u6_lzw.cpp), [`u6_lib_n.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/nuvie/files/u6_lib_n.cpp), [`tile_manager.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/nuvie/core/tile_manager.cpp), [`portrait_u6.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/nuvie/portraits/portrait_u6.cpp) and [`game_palette.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/nuvie/screen/game_palette.cpp)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Ultima V graphics](../u/ultima-5-graphics.md): the game before, with the same packing
- [Ultima VIII shape](../u/ultima-8-shape.md): a later format with a similar name

## Technical specification

All numbers are little-endian, 2 bytes long unless noted. Pixels have one byte.

**Packing:** the unpacked size in 4 bytes, then LZW with codes of 9 to 12 bits, low bits first, that grow as in GIF. 256 starts again, 257 ends. The first code is always 256. If it isn't, or the fourth byte of the file is not 0, Nuvie takes the file as not packed and starts reading at 8.

**Libraries:** many files hold several parts. They start with a list of offsets, 2 or 4 bytes each, in some files after the size of the file in 4 bytes. The first offset gives the length of the list. It counts from the start of the file, with the size if there is one. An offset can be 0; there is no part then.

### Tiles

2,048 tiles of 16 × 16 pixels. `MAPTILES.VGA` (packed) and `OBJTILES.VGA` are taken as one piece. `TILEINDX.VGA` has a number for each tile; times 16 it is the place of the tile. The first 2,048 bytes of `MASKTYPE.VGA` (packed) give its kind:

| Kind | Pixels |
|---|---|
| 0 | 256 bytes, nothing clear |
| 5 | 256 bytes, `FF` is clear |
| `0A` | blocks of pixels, see below |

Kind `0A` starts with a byte, the length counted in 16 bytes. Then each block is 2 bytes for the distance, counted on a grid 176 pixels wide, from the top left pixel or from the one after the last pixel of the block before, a byte for the number of pixels, and the pixels. The number 0 ends the tile.

### Shape

Four numbers: how far the picture goes to the right, left, up and down from its hot spot. The width is right + left + 1, the height up + down + 1. Then come blocks:

1. the number of pixels times 2, plus 1 if the block is packed; 0 ends the shape
2. x and y of the first pixel, signed, counted from the hot spot
3. the pixels

In a packed block a byte *n* comes first. If it is odd, the next byte is repeated *n* ÷ 2 times. If it is even, *n* ÷ 2 plain bytes follow. This goes on until the number of pixels is reached. `FF` is clear.

### Other files

- `.BMP`: packed; width, height, then plain pixels
- portraits: a library with 4-byte offsets of packed parts, each 56 × 64 plain pixels
- `U6MCGA.PTR`: packed; a library of ten shapes
- `U6.CH`: 256 letters of 8 bytes, one bit a pixel, high bit left
- `ANIMMASK.VGA`: packed; 32 masks of 64 bytes for the tiles 16 to 47, which lie over an animated tile. A mask is a number of clear pixels, then pairs of bytes: how many pixels stay and how many are clear. A 0 in a pair ends it.
- `U6PAL`: 256 colours with 3 bytes of 6 bits each, then 256 bytes of unknown meaning
- `PALETTES.INT`: 8 palettes of 576 bytes, with the 6-bit values packed without gaps, low bits first

## Open questions and notes

- The notes by nodling say that blocks of a shape are never packed. Nuvie reads packed blocks.
- They also say that `TILEINDX.VGA` is packed. Nuvie reads it as it is.

## Sources

- Date: <https://en.wikipedia.org/wiki/Ultima_VI:_The_False_Prophet> (April 1990)
- [description of the shapes](https://github.com/nuvie/nuvie/blob/759cc0c33bb1a555d6935976c467e52007c3aea1/docs/ultima6/u6shape.txt)
- [Ultima VI technical notes](https://www.oocities.org/nodling/ultima/text/ultima6/u6tech.txt)
- [Notes on Ultima VI](https://3e8.org/pub/ultima6/u6notes.txt)
- [`u6_shape.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/nuvie/files/u6_shape.cpp)
- [`u6_lzw.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/nuvie/files/u6_lzw.cpp)
- [`u6_lib_n.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/nuvie/files/u6_lib_n.cpp)
- [`tile_manager.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/nuvie/core/tile_manager.cpp)
- [`portrait_u6.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/nuvie/portraits/portrait_u6.cpp)
- [`game_palette.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/nuvie/screen/game_palette.cpp)
