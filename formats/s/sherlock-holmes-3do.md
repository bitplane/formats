---
id: sherlock-holmes-3do
name: "Sherlock Holmes 3DO graphics (3DA, 3DX)"
also_known_as: ["3DA", "3DX"]
kinds: ["raster", "animation", "game graphics, sprite or bitmap font"]
extensions: ["3da", "3dx"]
mime_types: []
platforms: ["3DO"]
developers: ["Mythos Software"]
first_released: "<=1994"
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

# Sherlock Holmes 3DO graphics (3DA, 3DX)

The graphics of the 3DO version of The Lost Files of Sherlock Holmes: The Case of the Serrated Scalpel. The animations of the opening are the 3DO form of the PC game's VDA and VDX pair, with 16-bit colours. The rooms use the 3DO's own cel pictures, and the letters have a small font format.

## How to recognise it

There is no signature in the animation files. A `.3da` and a `.3dx` file have the same name and belong together. Cel files start with one of the 3DO's chunk names, such as `CCB `.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays the game |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM: [`image_file.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/sherlock/image_file.cpp), for pieces, cels and font, and [`animation.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/sherlock/animation.cpp), for the frame list

## Samples

None recorded yet.

## Original software

The Lost Files of Sherlock Holmes: The Case of the Serrated Scalpel, for the 3DO (1994).

## Related formats

- [Mythos Visage (VGS, VDA, VDX)](../m/mythos-visage.md), the same for the PC

## Technical specification

Numbers are big-endian.

### Pieces of an animation (3DA)

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | size of the packed data |
| 2 | 2 | width − 1. If the top bit is set, 0x10000 is added to the size. |
| 4 | 1 | height − 1 |
| 5 | 2 | x on the screen |
| 7 | 1 | y on the screen |
| 8 | | packed pixels of 16 bits: 5 bits each of red, green and blue |

Pieces follow one another until the end of the file.

### Frame list (3DX)

16-bit numbers. 0xFFFF ends a frame, 0xFFFE ends the animation. Any other number is a piece to draw. If the top bit is set, x and y follow, 2 bytes each.

### Packed pixels

This is the packing of the 3DO's cel hardware. Each row starts with its length in 32-bit words, less two: 2 bytes for 8 bits a pixel and more, 1 byte for less. Then come packets, read bit by bit from the high end: 2 bits for the kind and 6 bits for the count less one.

| Kind | Meaning |
|---|---|
| 0 | end of the row |
| 1 | plain pixels follow |
| 2 | clear pixels |
| 3 | one pixel follows and is repeated |

### Room pictures

A header of 8 bytes: 4 bytes not known, the size of the data (2 bytes), x and y (1 byte each). The 3DO's control block for a cel follows, 68 bytes, and then the pixels. The size counts the control block too. In the block, the flags are 4 bytes at 0 (bit 0x200: packed). The 4 bytes at 52 have the bits of a pixel in their low 3 bits (1 to 6 stand for 1, 2, 4, 6, 8 and 16), width and height are 4 bytes each at 60 and 64. Rows that are not packed are filled up to 4 bytes. Blocks follow one another until the end of the file.

### Font

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | skipped |
| 4 | 4 | offset of the table of widths |
| 8 | 4 | offset of the pixels |
| 12 | 4 | meaning not known |
| 16 | 4 | height |
| 20 | 4 | bytes in a row |
| 24 | 4 | number of the last character |

The letters start with number 0, each with height × bytes in a row. Pixels have 4 bits, high half first. 0 is clear. For others ScummVM uses a grey of 20 less the value, out of 31.

## Open questions and notes

- One search for a description outside ScummVM found none.

## Sources

- Date: <https://en.wikipedia.org/wiki/The_Lost_Files_of_Sherlock_Holmes:_The_Case_of_the_Serrated_Scalpel>
- [`image_file.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/sherlock/image_file.cpp)
- [`animation.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/sherlock/animation.cpp)
