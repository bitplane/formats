---
id: might-and-magic-2-graphics
name: "Might and Magic II pictures (.16, .4)"
also_known_as: []
kinds: ["raster", "game graphics, sprite or bitmap font", "animation", "document, catalogue or container"]
extensions: ["16", "4"]
mime_types: []
platforms: ["MS-DOS"]
developers: ["New World Computing"]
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

# Might and Magic II pictures (.16, .4)

Pictures of Might and Magic II: Gates to Another World. The ending is the number of colours: `.16` for EGA and `.4` for CGA. The pictures are laid out as in King's Bounty by the same maker. The monsters are in a file with another layout, made of coloured runs.

## How to recognise it

There is no signature. The first 32-bit number is either the unpacked size of the only block, or the place of the first of several blocks. In the second case it is 4 times the number of blocks.

## Versions and variants

| Files | Layout |
|---|---|
| `globe`, `outb`, `outf`, `outdoor1` to `outdoor3`, `throw`, `sky`, `disk`, `endgame`, `book`, `nwcp`, `master`, `xfer` | sets of pictures |
| `monsters` | animated monsters |

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | shows them in the game |
| [MM2](https://github.com/Vairn/MM2) | a study of the game with a script, `decode_pc_gfx.py`, that reads both layouts. The repository has a `CLAUDE.md`, and many of its commits are marked as written with Claude, an AI tool |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM: [`images.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mm/mm2/gfx/images.cpp) for both layouts, [`lzw.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mm/mm2/utils/lzw.cpp) for the packing and [`resources.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mm/mm2/resources.cpp)
- MM2: [the graphics of the DOS version](https://github.com/Vairn/MM2/blob/e67409c4cd8a34858e2b25e6b41600092c238c0f/EXTRACTED/docs/54-pc-dos-graphics-formats.md), checked against files of the game

## Samples

None recorded yet.

## Original software

Might and Magic II: Gates to Another World, for MS-DOS.

## Related formats

- [Might and Magic II pictures for the Amiga](../m/might-and-magic-2-amiga-graphics.md): the same game on another computer
- [King's Bounty graphics](../k/kings-bounty-graphics.md), with the same sets of pictures
- [Might and Magic I pictures (DTA, SCREEN)](../m/might-and-magic-1-graphics.md) and [World of Xeen pictures (Might and Magic IV and V)](../x/xeen-graphics.md)

## Technical specification

All numbers are little-endian.

### Blocks

A file is one packed block, or a table of 32-bit places followed by the blocks. A place of 0 is an empty block. A block has its unpacked size in 32 bits, then LZW data with codes of 9 to 12 bits, lowest bit first. Code 100 hex clears the table and 101 hex ends the data; the first free code is 102 hex. The codes get one bit longer as soon as the next free code is 200, 400 and 800 hex. The first code after a clear is a plain byte and adds nothing to the table.

### Sets of pictures

| Size | Meaning |
|---|---|
| 2 | number of pictures |
| 4 for each | place of the picture, place of its mask (0 = none), 16 bits each |

A picture has its width and height in 16 bits each, then its rows from the top:

- `.16`: 4 bits per pixel, the left one in the high half. ScummVM fills the rows up to 4 bytes. The MM2 study takes them as filled up to whole bytes only.
- `.4`: 2 bits per pixel, the left one in the highest bits, rows filled up to whole bytes.
- Mask: 1 bit per pixel, the left one in the highest bit, rows filled up to whole bytes.

### Monsters

The table has 75 places. Where one is 0, the next that isn't is used. An unpacked block has:

| Size | Meaning |
|---|---|
| 2 | number of frames |
| 2 for each | place of the frame |
| up to the first frame | steps of the animation: pairs of a frame number and a delay. FF ends a row of steps, FF FF ends them all. In EGA one byte is left over before the first frame |

A frame has one byte each for x, y, width and height, then the pixels as runs: the high half of a byte plus one is the length, the low half the colour. Frame 0 is the whole monster, and the others are drawn on top of it. The clear colour is 5 in EGA. In CGA all colours from 4 up are clear, and 0 to 3 are black, cyan, magenta and white. The game puts a monster together on an area of 96×96 pixels, and there the frames don't lie exactly at x and y: ScummVM adds 7 to y. In CGA it adds 3 to x. In EGA it makes x even, by dropping its lowest bit, and adds 4, or 5 if the width is odd.

The colours of the EGA monsters go through a table in the program: 0, 1, 2, 9, 6, 8, 10, 3, 4, 5, 7, 11, 12, 13, 14, 15.

## Open questions and notes

- The two sources read the number of pictures and the pair of places in a set differently. The MM2 study takes only the low 6 bits of the first byte as the number, the second byte as flags, and the pair as the start and end of a picture. ScummVM takes a number of 16 bits and the places of the picture and its mask.

## Sources

- Date: <https://en.wikipedia.org/wiki/Might_and_Magic_II:_Gates_to_Another_World> (1988 to 1990 on computers)
- [MM2: the graphics of the DOS version](https://github.com/Vairn/MM2/blob/e67409c4cd8a34858e2b25e6b41600092c238c0f/EXTRACTED/docs/54-pc-dos-graphics-formats.md)
- [`images.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mm/mm2/gfx/images.cpp)
- [`lzw.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mm/mm2/utils/lzw.cpp)
- [`resources.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mm/mm2/resources.cpp)
