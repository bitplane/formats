---
id: labyrinth-of-time-graphics
name: "The Labyrinth of Time pictures"
also_known_as: ["DIFF", "VGAF"]
kinds: ["raster", "animation", "game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["DOS", "Windows", "Amiga", "Classic Mac OS", "Amiga CD32"]
developers: ["Terra Nova Development"]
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

# The Labyrinth of Time pictures

Pictures and animations of The Labyrinth of Time (1993), an adventure game by Terra Nova Development. Full screens, short animations and close-ups are all in one block format. Its frames store only what changed since the frame before. Small pieces to draw over a screen are stored plainly, and letters have a format of their own.

The files are in the folders `PICT` (screens 320 pixels wide) and `SPICT` (the high resolution set).

## How to recognise it

A picture or animation starts with the bytes 61 9A A8 48. A font starts with the letters `VGAF`. A small image piece has no mark.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays the game from its original files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM: [`anim.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/lab/anim.cpp) reads the pictures and animations, [`utils.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/lab/utils.cpp) has the packing, [`image.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/lab/image.cpp) the image pieces and [`resource.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/lab/resource.cpp) the fonts

## Samples

No test files found.

## Original software

The Labyrinth of Time (1993), published by Electronic Arts and later sold again by Wyrmkeep Entertainment.

## Related formats

None known.

## Technical specification

All numbers are little-endian.

### Pictures and animations

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | mark, 0x48A89A61 |
| 4 | 4 | 0 |
| 8 | 4 | size of the header that follows, h |
| 12 | 2 | version |
| 14 | 2 | width |
| 16 | 2 | height |
| 18 | 1 | bits per pixel |
| 19 | 1 | frames per second; ScummVM takes 1 as 0 |
| 20 | 4 | buffer size, not used by ScummVM |
| 24 | 2 | machine, not used by ScummVM |
| 26 | 4 | flags |
| 30 | h − 18 | skipped; meaning not known |

Blocks follow up to the end. Each has a 32-bit type, a 32-bit size and that many bytes of data:

| Type | Data |
|---|---|
| 8 | palette, 256 × red, green, blue, from 0 to 63 |
| 10 | plain pixels |
| 11 | pixels, packed by rows |
| 12 | pixels, packed by columns |
| 20 | difference by rows |
| 21 | difference by columns |
| 25, 26 | nothing changed in this part |
| 30, 31 | sound: 4 bytes skipped, 16-bit rate, 2 bytes skipped, samples |
| 65535 | end of the file |

ScummVM skips other types. A picture is cut into parts of 65,536 bytes, and each block of pixels is for the next part. A frame is finished when all its parts have come.

**Type 11:** the first 4 bytes are skipped. Then a signed byte n: above 0, copy the next n bytes; 0 or below, repeat the next byte −n times; 127 ends the data.

**Type 12:** the same commands, but written down the columns. 127 ends each column.

**Type 20:** one byte is skipped. The next is the unit: 0 for bytes, 1 for 16-bit words. Then pairs of bytes follow, skip and copy: move on by that many units, then copy that many from the data. A pair 255, 0 means that two 16-bit numbers follow for skip and copy. A pair 255, 255 ends the data.

**Type 21:** the unit is 0, 1 or 3 for 1, 2 or 4 bytes. The pairs work down a column. A skip of 255 ends the column, and its second byte says how many columns to move on.

### Image piece

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width |
| 2 | 2 | height |
| 4 | 4 | skipped; meaning not known |
| 8 | width × height | pixels, one byte each, padded to an even number |

When the piece is drawn as a mask, colour 0 is clear, and all others stand for the colour one lower. The palette is the one of the screen.

### Font

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `VGAF` |
| 4 | 2 | height |
| 6 | 256 | width of each letter |
| 262 | 512 | 256 × 16-bit place of each letter in the data |
| 774 | 4 | skipped; meaning not known |
| 778 | | the letters |

A letter is one byte with the number of bytes in a row, then its rows, one bit a pixel, the leftmost in the highest bit. A letter with a width of 0 has no picture.

## Open questions and notes

- The Amiga version has its own fonts, and ScummVM doesn't read them.
- One web search found no other description of these files.

## Sources

- <https://wiki.scummvm.org/index.php/The_Labyrinth_of_Time>
- [`anim.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/lab/anim.cpp)
- [`utils.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/lab/utils.cpp)
- [`image.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/lab/image.cpp)
- [`resource.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/lab/resource.cpp)
