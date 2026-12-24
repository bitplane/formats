---
id: 3-skulls-of-the-toltecs-graphics
name: "3 Skulls of the Toltecs graphics"
also_known_as: ["Toltecs engine graphics"]
kinds: ["raster", "animation", "game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Revistronic"]
first_released: "<=1996"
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

# 3 Skulls of the Toltecs graphics

The pictures of 3 Skulls of the Toltecs, an adventure game in the Wild West by Revistronic. The backgrounds can be larger than the screen. All pictures have up to 256 colours and are packed with simple runs.

## How to recognise it

All pictures are in one file named `WESTERN`. It starts with 4-byte offsets. The first one divided by 4 is the number of entries. The entries have neither names nor signatures: the scripts of the game know what each one is.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | shows the pictures while the game runs |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found apart from ScummVM's source: [`screen.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/toltecs/screen.cpp), [`sprite.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/toltecs/sprite.cpp), [`animation.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/toltecs/animation.cpp), [`segmap.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/toltecs/segmap.cpp), [`toltecs.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/toltecs/toltecs.cpp) and [`resource.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/toltecs/resource.cpp). One search found no other description or reader.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

All numbers are little-endian. Palettes have 6 bits for each colour.

**Background:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | size of the picture data |
| 4 | 2 | height |
| 6 | 2 | width |
| 8 | 384 | palette of 128 colours |
| 392 | | pixels |

A byte below `80` is one pixel. With the top bit set, the low 7 bits are the pixel, and the next byte plus 2 is how often it is repeated.

At the size plus 4 follows a map for the scene: masks of parts that lie in front, areas where one can walk, and areas with other data. It starts with the size of the masks and their number, 2 bytes each. Each mask has y, x, height, width, the offset of its runs (counted from the number of masks) and a priority, 2 bytes each. A run is one byte: the low 7 bits are the length, and the top bit says that this part of the background lies in front.

**Sprites:** 12 bytes for each frame: y, x, height and width in 2 bytes each, then the offset of its pixels in 4 bytes. The pixels are runs, row by row, in one of three forms. The file does not say which: the scripts do. Runs don't cross the end of a row.

| Form | Run |
|---|---|
| 16 colours | one byte: high 4 bits the colour, low 4 bits the length. 0 is clear. The game adds a number to the colours of each sprite |
| 256 colours | a byte for the colour, a byte for the length. `FF` is clear. For others the two halves of the colour are swapped |
| shadow | one byte: the top bit says shadow or clear, the low 7 bits are the length |

**Pictures of the panel:** the size of the header in 2 bytes, a byte for the width, a byte for the height, then runs as in a background. `E0` is added to each pixel.

**Mouse pointer:** 16 × 16 pixels in 64 bytes: for every 8 pixels two bytes, high bit left. In the first a 0 is clear. In the second 0 stands for colour `E0` and 1 for `E5`.

**Font:** byte 1 is the space between letters, byte 2 the height, byte 3 the width of a space. The widths from character `21` on start at 4. The 2-byte offsets of the letters start at `E0`, and are counted from `298` (all hexadecimal). A letter is made of runs, row by row, one byte each: the low 4 bits are the length. If the top bit is set, the pixels are clear. If not, bit `10` stands for the colour of the text, and without it for the outline, colour 0.

**Animation:** height, width and number of frames in 2 bytes each, a palette of 768 bytes, then the frames, each with its size in 4 bytes in front. If the size is 1, the byte is the number of frames for which the picture stays as it is. A size of 0 is read as 1 too. A frame is pairs of bytes, a count and a colour. If the count is 0, the second byte is the number of pixels that stay as they were. Otherwise the colour, with its two halves swapped, is drawn that many times.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/3_Skulls_of_the_Toltecs> (the game came out in 1996)
- [`screen.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/toltecs/screen.cpp)
- [`sprite.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/toltecs/sprite.cpp)
- [`animation.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/toltecs/animation.cpp)
- [`segmap.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/toltecs/segmap.cpp)
- [`toltecs.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/toltecs/toltecs.cpp)
- [`resource.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/toltecs/resource.cpp)
