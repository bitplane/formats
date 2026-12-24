---
id: tsage-graphics
name: "TsAGE graphics"
also_known_as: ["Tsunami RLB", "Ringworld graphics", "Tsunami ADG Engine"]
kinds: ["raster", "animation", "game graphics, sprite or bitmap font"]
extensions: ["rlb"]
mime_types: []
platforms: ["DOS"]
developers: ["Tsunami Games"]
first_released: "<=1993"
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

# TsAGE graphics

The pictures, sprites, backgrounds and fonts in the adventure games of Tsunami Games: Ringworld, Blue Force and Return to Ringworld. They are packed together in files with the ending `.RLB`. Tsunami called its sprites "visages".

## How to recognise it

An `.RLB` file starts with the letters `TMI-`, and so does each block in it.

## Versions and variants

From Return to Ringworld on, the index counts offsets in steps of 16 bytes, so files can be larger. The games after Ringworld have an entry 9999 in a visage that says which frames are mirror images of others.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | shows the pictures while a game runs |
| [improved-spoon](https://github.com/multimediamike/improved-spoon) | Python scripts that take apart and rebuild the files of Return to Ringworld, and turn its fonts and visages into PGM pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Tsunami RLB](https://web.archive.org/web/2020id_/http://wiki.xentax.com/index.php/Tsunami_RLB) in the Xentax wiki, which is gone (archived copy): the blocks, the index, the numbers of the kinds, and fonts
- improved-spoon: [`unpack-rlb-file.py`](https://github.com/multimediamike/improved-spoon/blob/79f31aa8bf5d8068b4b41631818c4766dcb2a7c6/tsunami/unpack-rlb-file.py) and [`unpack_tsunami_font.py`](https://github.com/multimediamike/improved-spoon/blob/79f31aa8bf5d8068b4b41631818c4766dcb2a7c6/tsunami/unpack_tsunami_font.py)
- ScummVM: [`resources.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/tsage/resources.cpp), [`graphics.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/tsage/graphics.cpp), [`core.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/tsage/core.cpp) and [`scenes.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/tsage/scenes.cpp)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

All numbers are little-endian, 2 bytes long unless noted. Pixels have 256 colours.

### File (RLB)

The file is a row of blocks. A block is `TMI-`, a byte for its kind, a byte for the number of entries, then 12 bytes for each entry:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of the entry |
| 2 | 2 | packed size, low 16 bits |
| 4 | 2 | unpacked size, low 16 bits |
| 6 | 1 | bits 16–19 of the packed size in the low half, of the unpacked size in the high half |
| 7 | 1 | the top 3 bits: 0 plain, 1 packed |
| 8 | 4 | offset from the start of the block |

Entry 0 of the first block is an index of all blocks: the number of the block, then 2 bytes with the kind in the low 5 bits and bits 16–26 of the offset above them, then the low 16 bits of the offset. Three numbers `FFFF` end it.

The packing is LZW with codes of 9 to 12 bits, low bits first. The width grows as in GIF. 256 starts again, 257 ends, the first new code is 258.

Kinds with pictures are 2 image, 3 palette, 4 visage, 7 font, 8 pointer and 14 bitmap.

### Picture and visage

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width |
| 2 | 2 | height |
| 4 | 4 | x and y of the centre |
| 8 | 1 | the clear colour |
| 9 | 1 | flags; bit 1 means packed |
| 10 | | pixels |

Packed pixels, by the first byte: below `80`, that many plain pixels follow. `80`–`BF`: the low 6 bits say how many to leave clear. `C0`–`FF`: the next byte is repeated as often as the low 6 bits say.

A visage has the number of its frames, a 4-byte offset for each, then the pictures. Entry 9999, where there is one, has a number and then 4 bytes for each visage in the block: the low byte is the visage to use, bit 30 flips it left to right, bit 31 top to bottom. If neither bit is set, the visage itself is used. Visages count from 1 here.

### Background

A background is a block of kind 14. Entry 9999 has its width and height. The others are pieces of 160 × 100 plain pixels, numbered down the columns: the first column from top to bottom, then the next one.

### Palette

The first colour, the number of colours, 2 bytes of unknown meaning, then red, green and blue for each.

### Font

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of letters. It is not always right; ScummVM takes the first offset, less 12, divided by 4. |
| 6 | 2 | height |
| 8 | 2 | width |
| 10 | 2 | bits a pixel, 1 or 2 |
| 12 | 4 each | offset of each letter |

A letter starts with 2 bytes: bits 0–4 are the width, 5–10 the height, 11–15 how far down it starts. The pixels follow, high bits first. A row does not start on a new byte.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Ringworld:_Revenge_of_the_Patriarch> (1993; the ScummVM wiki says 1992)
- [Tsunami RLB](https://web.archive.org/web/2020id_/http://wiki.xentax.com/index.php/Tsunami_RLB)
- [`unpack-rlb-file.py`](https://github.com/multimediamike/improved-spoon/blob/79f31aa8bf5d8068b4b41631818c4766dcb2a7c6/tsunami/unpack-rlb-file.py)
- [`unpack_tsunami_font.py`](https://github.com/multimediamike/improved-spoon/blob/79f31aa8bf5d8068b4b41631818c4766dcb2a7c6/tsunami/unpack_tsunami_font.py)
- [`resources.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/tsage/resources.cpp)
- [`graphics.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/tsage/graphics.cpp)
- [`core.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/tsage/core.cpp)
- [`scenes.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/tsage/scenes.cpp)
