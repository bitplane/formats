---
id: neverhood-graphics
name: "The Neverhood pictures and animation (BLB)"
also_known_as: ["BLB"]
kinds: ["game graphics, sprite or bitmap font", "animation", "document, catalogue or container"]
extensions: ["blb"]
mime_types: []
platforms: ["Windows"]
developers: ["The Neverhood, Inc."]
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
needs: ["date", "specification"]
---

# The Neverhood pictures and animation (BLB)

The pictures of The Neverhood (1996), an adventure game made with clay figures. All files of the game are in a few big `.blb` archives, without names: a file is known by a number worked out from its name. Pictures, palettes and animations have a layout of their own.

## How to recognise it

An archive starts with 40 49 00 02 07 00 (hexadecimal). At offset 8 is the size of the whole file. The files inside have no signature; the archive gives their type.

## Versions and variants

| Type in the archive | Content |
|---|---|
| 2 | picture |
| 3 | palette |
| 4 | animation |
| 5 | positions and other data |
| 6 | text |
| 7, 8 | sound and music |
| 10 | film |

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays the game |
| [pyBLB](https://github.com/michal4132/pyBLB) | takes files out of an archive, turns pictures and animations into images, and puts files back |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM: [`blbarchive.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/neverhood/blbarchive.cpp) (archive), [`graphics.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/neverhood/graphics.cpp) (pictures), [`resource.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/neverhood/resource.cpp) (animations), [`resource.h`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/neverhood/resource.h)
- pyBLB, [`pyBLB.py`](https://github.com/michal4132/pyBLB/blob/9e17510a3272aa8c48e25dae8ff0e6d5764ae27e/pyBLB.py)

## Samples

- The `.blb` files in the folder `DATA` of [The Neverhood](https://archive.org/details/neverhood_202508), inside `Neverhood.iso`

## Original software

- [The Neverhood](https://archive.org/details/neverhood_202508) (1996) at the Internet Archive: an image of the CD. The game was not run

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

**Archive**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | 0x02004940 |
| 4 | 2 | 7 |
| 6 | 2 | size of the extra data |
| 8 | 4 | size of the archive |
| 12 | 4 | number of files |
| 16 | 4 each | the number that stands for each name |
| | 20 each | a record for each file |
| | | the extra data |

| Offset in a record | Size | Meaning |
|---|---|---|
| 0 | 1 | type |
| 1 | 1 | packing: 1 none, 3 PKWARE DCL ("implode"), 0x65 another name for a file |
| 2 | 2 | place in the extra data, counted from 1; 0 means none |
| 4 | 4 | time |
| 8 | 4 | place in the archive |
| 12 | 4 | size in the archive |
| 16 | 4 | full size |

With packing 0x65 there is no data. The "size in the archive" is then the number of the name to use instead.

**Picture**

First come flags in 2 bytes. They tell which of the next parts are there:

| Flag | Size | Part |
|---|---|---|
| 2 | 4 | width, height |
| 4 | 4 | x, y |
| 8 | 1024 | palette: red, green, blue and an unused byte for 256 colours |
| 16 | | the pixels, one byte each, rows from the top |

With flag 1 the pixels are packed. Without it every row is filled up to a multiple of 4 bytes.

Packed pixels are blocks. A block starts with a number of rows and a number of pieces in each row (2 bytes each). For each piece there is the x where it starts, counted from the left edge of the picture, the number of pixels, and the pixels. A block with 0 pieces leaves its rows empty. A block with 0 rows is the end. Pixels that no piece covers are see-through.

A palette file is 1024 bytes, like the palette in a picture.

**Animation**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of animations in the file |
| 2 | 2 | place of the frame lists |
| 4 | 4 | place of the pixels |
| 8 | 4 | place of a palette, or 0 |
| 12 | 8 each | for each animation: number of its name (4), number of frames (2), place of its first frame record (2), counted from the start of the frame lists |

One file can hold several animations, each with its own name in the archive. The name wanted is looked up in the list.

A frame record has 32 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | number of a name for the frame |
| 4 | 2 | how long it stays |
| 6 | 8 | x, y, width, height of the picture |
| 14 | 4 | steps in x and y |
| 18 | 8 | x, y, width, height for collisions |
| 26 | 2 | not used |
| 28 | 4 | place of the packed pixels, from the start of the pixels |

The pixels of a frame are always packed, and have no header of their own.

## Open questions and notes

- The two readers agree on the archive, the flags, the packing and the frame record. They differ in three places:
  - pyBLB reads rows that are not packed without the fill up to 4 bytes.
  - It starts at the first frame list of a file and doesn't add the place given for the wanted animation.
  - While it looks for a name in an animation file it moves on by 4 bytes, not 8.
- The extra data holds a value that is needed for sounds. pyBLB says that it holds width and height for pictures and animations.

## Sources

- [The Neverhood](https://archive.org/details/neverhood_202508) at the Internet Archive: list of what is on the CD
- Date and maker: <https://en.wikipedia.org/wiki/The_Neverhood>
- [`blbarchive.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/neverhood/blbarchive.cpp), [`graphics.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/neverhood/graphics.cpp), [`resource.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/neverhood/resource.cpp), [`resourceman.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/neverhood/resourceman.cpp)
- [`pyBLB.py`](https://github.com/michal4132/pyBLB/blob/9e17510a3272aa8c48e25dae8ff0e6d5764ae27e/pyBLB.py)
- [`resource.h`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/neverhood/resource.h)
