---
id: prince-and-coward-graphics
name: "The Prince and the Coward graphics"
also_known_as: ["Galador", "PTC"]
kinds: ["raster", "animation", "game graphics, sprite or bitmap font", "icon or cursor"]
extensions: ["ptc", "raw", "cur"]
mime_types: []
platforms: ["Windows"]
developers: ["Metropolis Software House"]
first_released: "<=1998"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# The Prince and the Coward graphics

The pictures of the adventure game The Prince and the Coward (1998). They lie in archives with the name `databank.ptc`. The background of a place is an ordinary BMP file, and the large moving scenes are FLC files. Figures, objects and full screens have layouts of their own.

## How to recognise it

Nothing but `MASM` or `masm` in front of packed data. The files are known by their names in the archive.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays the game |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM: [`animation.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/prince/animation.cpp), [`object.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/prince/object.cpp), [`mhwanh.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/prince/mhwanh.cpp) (full screens), [`cursor.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/prince/cursor.cpp), [`decompress.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/prince/decompress.cpp), [`archive.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/prince/archive.cpp)

## Samples

None recorded yet.

## Original software

Not found as a free copy: the titles on archive.org and one web search gave no demo and no disc. The game is [on sale at GOG](https://www.gog.com/en/game/galador_the_prince_and_the_coward) with the title Galador: The Prince and the Coward.

## Related formats

- [The Prince and the Coward font](../p/prince-and-coward-font.md): the fonts of the same game
- [FLI / FLC (Autodesk Animator)](../f/fli-flc.md), [BMP](../b/bmp.md)

## Technical specification

Numbers have the low byte first, except where this page says something else. Pictures have one byte for a pixel. The palette is the one of the background.

**Archive:** the place and the size of the table are at 4 and 8, combined with the letters `MOK-` and `SOFT` by exclusive or. The table is scrambled too: a running number is added to every byte. Each entry has 32 bytes, with the name in the first 24, the place at 24 and the size at 28.

**Packed files** start with `MASM`. The size when unpacked is at 14 (4 bytes, high byte first), and the packed data starts at 18.

**Files by name**

| Name | Content |
|---|---|
| `room` | background, a BMP file |
| `AN` and a number | FLC animation |
| `OB` and a number | object |
| `MS` and a number | mask |
| `logo.raw`, `walizka` | full screen |
| `mouse1.cur`, `mouse2.cur` | mouse arrow |
| `shadow`, `shadow2`, `path` | pictures with one bit for a pixel, for the program only |

**Full screen:** 32 bytes not read, 256 colours with 3 bytes for red, green and blue (0 to 255), then 640 × 480 pixels.

**Object and mouse arrow:** 4 bytes not read, width and height (2 bytes each), pixels. For the mouse arrow, colour 255 is clear.

**Animation of a figure**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | not used |
| 2 | 2 | where the loop begins |
| 4 | 2 | number of steps |
| 6 | 2 | number of pictures (not used) |
| 8 | 2 | x |
| 10 | 2 | y |
| 12 | 4 | place of the list of steps |
| 16 | 4 each | place of each picture |

A step has x and y to add (2 bytes each, with sign), the number of the picture (2) and 2 bytes not known. The number of pictures is the highest number in the list, and 1. All places count from the start of the file.

A picture has its width and height (2 bytes each) and then either the pixels, or `masm`, a size (4 bytes) and packed data.

**Packing:** bits come from the data a byte at a time, highest bit first. Whole bytes are taken from the same data, from where the next byte would be read. These steps repeat until enough is unpacked:

1. Plain bytes. Count the bits that are 1, up to a 0 or up to six. For one to five, so many bytes follow. For six, count the 1 bits up to the next 0 (k), then read a number with k + 1 bits. The number of bytes is this number + 2^(k+1) + 4.
2. The length of a copy. If the next bit is 0 and the one after it is 0, copy 2 bytes. If they are 0 and 1, copy 3 bytes. If the next bit is 1, count the 1 bits up to the next 0 (k) and read a number with k + 1 bits. The length is this number + 2^(k+1) + 2.
3. The distance. For a copy of 2 bytes it is a number of 9 bits. For the others, 3 bits choose a line of this table, and the distance is the number read + the number to add:

| Choice | Bits | Add |
|---|---|---|
| 0 | 5 | 0 |
| 1 | 7 | 32 |
| 2 | 9 | 160 |
| 3 | 10 | 672 |
| 4 | 11 | 1696 |
| 5 | 12 | 3744 |
| 6 | 13 | 7840 |
| 7 | 14 | 16032 |

The distance goes back from the place where the next byte goes.

## Open questions and notes

- This page rests on one reader, the one in ScummVM.
- In the size after `masm`, ScummVM sees both the size to read and the size when unpacked.

## Sources

- Date and maker: <https://en.wikipedia.org/wiki/The_Prince_and_the_Coward>
- [`resource.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/prince/resource.cpp), [`prince.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/prince/prince.cpp), for the names
- [`animation.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/prince/animation.cpp)
- [`object.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/prince/object.cpp)
- [`mhwanh.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/prince/mhwanh.cpp)
- [`cursor.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/prince/cursor.cpp)
- [`decompress.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/prince/decompress.cpp)
- [`archive.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/prince/archive.cpp)
