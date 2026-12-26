---
id: made-engine-graphics
name: "MADE engine graphics"
also_known_as: ["FLEX", "Multimedia Applications Development Environment"]
kinds: ["raster", "animation", "game graphics, sprite or bitmap font"]
extensions: ["dat", "prj"]
mime_types: []
platforms: ["DOS", "Classic Mac OS", "FM Towns", "NEC PC-98"]
developers: ["Activision"]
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

# MADE engine graphics

Pictures, animations and fonts in the games Activision made with MADE, its Multimedia Applications Development Environment: The Manhole: New and Enhanced (1992), Leather Goddesses of Phobos 2 (1992), Rodney's Funscreen (1992) and Return to Zork (1993). A picture is cut into blocks of 4 × 4 pixels, and each block has one, two, four or sixteen colours. The films of Return to Zork use the same blocks: see [Zork PMV film](../z/zork-pmv.md).

## How to recognise it

In the archive an index starts with `INDX`, and a type mark such as `FLEX` tells what its entries are. Entries have no mark. The pictures of the EGA version of The Manhole start with `Flex`.

## Versions and variants

| Kind | Where |
|---|---|
| Picture | entries of type `FLEX` |
| Picture in parts | the EGA version of The Manhole |
| Animation | entries of type `ANIM` |
| Font | entries of type `FONT` |

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays the games from their original files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM: [`resource.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/made/resource.cpp) for the archive and the headers, [`graphics.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/made/graphics.cpp) for the blocks

## Samples

None recorded yet.

## Original software

The Manhole: New and Enhanced, Leather Goddesses of Phobos 2, Rodney's Funscreen and Return to Zork.

## Related formats

- [Zork PMV film](../z/zork-pmv.md)

## Technical specification

Numbers are little-endian unless it says otherwise. Pixels are places in a palette of up to 256 colours.

### Archive

24 bytes that are skipped, then a 16-bit number of indexes. Each index has a type mark of 4 bytes and a 32-bit place, and 16 bytes that are skipped. Types with pictures are `FLEX`, `ANIM` and `FONT`; the others hold sounds, music, menus and programs.

An index:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `INDX` |
| 4 | 4 | size |
| 8 | 4 | not explained |
| 12 | 4 | type |
| 16 | 2 + 2 | two counts; the larger is used |
| 20 | 2 | not explained |
| 22 | 8 each | 32-bit place and 32-bit size of each entry |

Entries are numbered from 1. At its place each has 62 bytes in front of its data.

### Picture

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | 1 if there is a palette |
| 1 | 1 | flags for the commands |
| 2 | 1 | flags for the pixels |
| 3 | 1 | flags for the masks |
| 4 | 2 | place of the commands |
| 6 | 2 | place of the pixels |
| 8 | 2 | place of the masks |
| 10 | 2 | bytes of commands for a row of blocks |
| 12 | 2 | not explained |
| 14 | 2 | width |
| 16 | 2 | height |
| 18 | | palette, up to the commands: red, green, blue for each colour |

The picture is cut into blocks of 4×4 pixels, from the left and from the top. The commands are 16-bit numbers with 2 bits for each block, lowest bits first. Each row of blocks starts a new number:

| Command | From the pixels | From the masks |
|---|---|---|
| 0 | 1 colour | nothing |
| 1 | 2 colours | 1 bit for each pixel |
| 2 | 4 colours | 2 bits for each pixel |
| 3 | nothing | 16 pixels; in a frame that changes the one before: nothing, the block stays as it was |

In a block the pixels go row by row from the top left, and the bits in the masks start with the lowest: 16 bits in 2 bytes for command 1, 32 bits in 4 bytes for command 2. They give the place of the colour among those just read. What lies outside the picture is dropped.

If flag 2 is set, that part is stored with 4 bits for each byte, low half first.

### Picture in parts

`Flex` and a header of 36 bytes, then parts with a mark of 4 bytes and a size of 32 bits, high byte first:

| Mark | What it holds |
|---|---|
| `Rect` | 4 bytes skipped, then height and width, 16 bits each, high byte first |
| `fGCo` | palette |
| `fMap` | commands: 16-bit bytes per row, 11 bytes skipped, flags, data |
| `fLCo` | pixels: 9 bytes skipped, flags, data |
| `fPix` | masks: 9 bytes skipped, flags, data |

### Animation

| Offset | Size | Meaning |
|---|---|---|
| 10 | 2 | flags; bit 0: frames change the one before |
| 12 | 2 | width |
| 14 | 2 | height |
| 20 | 2 | number of frames |
| 26 | 4 each | place of each frame |

Each frame has a header of its own, and its places are counted from the start of the frame:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | not explained |
| 8 | 2 | width |
| 10 | 2 | height |
| 12 | 2 + 2 | place of the commands, then 2 bytes that are skipped |
| 16 | 2 + 2 | the same for the pixels |
| 20 | 2 + 2 | the same for the masks |
| 24 | 2 | bytes of commands for a row of blocks |

Commands, pixels and masks are as in a picture, without the flags. In a frame that changes the one before, all pixels that come out as 0 leave the old pixel as it was.

### Font

One byte for the height, then characters 28 to 255. Each has a byte for its width and one byte for each row, highest bit at the left. All letters are 8 pixels wide in the file; the width is the step to the next letter.

## Open questions and notes

- The version of the archive in the EGA version of The Manhole has separate files for each kind of data, with `FLEX` lists of their own.
- One search for a tool that takes pictures out of these archives found none.

## Sources

- <https://wiki.scummvm.org/index.php/Leather_Goddesses_of_Phobos_2>
- <https://wiki.scummvm.org/index.php/Rodney%27s_Funscreen>
- <https://en.wikipedia.org/wiki/Return_to_Zork>
- <https://en.wikipedia.org/wiki/The_Manhole>
- [`resource.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/made/resource.cpp)
- [`graphics.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/made/graphics.cpp)
