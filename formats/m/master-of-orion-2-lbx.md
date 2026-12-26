---
id: master-of-orion-2-lbx
name: "LBX graphics and fonts (Master of Orion II)"
also_known_as: []
kinds: ["animation", "game graphics, sprite or bitmap font", "document, catalogue or container"]
extensions: ["lbx"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Simtex"]
first_released: "1996"
date_basis: "sourced: [Wikipedia](https://en.wikipedia.org/wiki/Master_of_Orion_II:_Battle_at_Antares), the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "specification"]
---

# LBX graphics and fonts (Master of Orion II)

The packages of Master of Orion II. The package itself is nearly the same as in the first game, but the pictures are not: they are stored row by row, and the colours take 4 bytes.

## How to recognise it

The bytes AD FE stand at offset 2. This is also so in the first Master of Orion and in Master of Magic. The packages differ inside: see the head of the pictures.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [OpenOrion2](https://github.com/nextghost/openorion2/blob/dd428f1b7c66bf758d56f8276ec644538bc73641/src/gfx.cpp) | a new engine for the game; draws pictures and letters |
| [jslbx](https://github.com/widmoser/jslbx/blob/6c342b99e0e7c1c9f8876c87b9808d4b5d87b9e9/src/jslbx.ts) (TypeScript) | library that reads the pictures for a web page |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- OpenOrion2, [`gfx.cpp`](https://github.com/nextghost/openorion2/blob/dd428f1b7c66bf758d56f8276ec644538bc73641/src/gfx.cpp) and [`lbx.cpp`](https://github.com/nextghost/openorion2/blob/dd428f1b7c66bf758d56f8276ec644538bc73641/src/lbx.cpp): readers of pictures, fonts and packages
- jslbx, [`jslbx.ts`](https://github.com/widmoser/jslbx/blob/6c342b99e0e7c1c9f8876c87b9808d4b5d87b9e9/src/jslbx.ts): a second reader of packages and pictures

## Samples

None recorded yet.

## Original software

Master of Orion II: Battle at Antares, sold by MicroProse.

## Related formats

- [LBX graphics and fonts (Master of Orion)](../m/master-of-orion-lbx.md): the packages of the first game and of Master of Magic

## Technical specification

Numbers have the low byte first.

**Package:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of items n |
| 2 | 2 | 0xFEAD |
| 4 | 4 | not used by the readers |
| 8 | 4 × n | places of the items |
| 8 + 4 × n | 4 | end of the last item |

**Picture:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width |
| 2 | 2 | height |
| 4 | 2 | not used by the readers |
| 6 | 2 | number of frames f |
| 8 | 2 | time for which a frame stays |
| 10 | 2 | flags |
| 12 | 4 × f | places of the frames, counted from the start of the picture |
| 12 + 4 × f | 4 | end of the last frame, which is also the size of the picture |

| Flag | Meaning |
|---|---|
| 0x0100 | frames aren't packed |
| 0x0400 | each frame starts empty. Without it, a frame is drawn over the one before |
| 0x0800 | colour 0 is transparent |
| 0x1000 | has its own palette |
| 0x2000 | "junction"; no reader uses it |

**Palette**, only with flag 0x1000, directly after the places: first colour (2), number of colours (2), then 4 bytes for each colour: one that is skipped, red, green, blue. The values go from 0 to 63. A picture without a palette of its own, and all colours that its palette leaves out, need one from elsewhere.

**Frame, not packed:** width × height bytes, row by row from the top.

**Frame, packed:** the number 1 (2 bytes) and the first row y that is drawn (2). Then come pieces with a head of two numbers, a and b (2 bytes each):

- a above 0: go b pixels to the right and put down a pixels, which follow. After an odd number of pixels there is one more byte to skip
- a = 0: go b rows down and back to the left edge

The frame is complete when the row lies below the picture. Pixels that no piece covers stay as they were, or empty.

**Fonts** are item 0 of `fonts.lbx`. The other languages have `fontsg.lbx`, `fontsf.lbx`, `fontss.lbx` and `fontsi.lbx`.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 16 | the numbers 25, 50, 10 and 0x404032 (4 bytes each) |
| 0x56C | 2 each | heights of the fonts. 0 ends the list |
| 0x59C | 256 for each font | widths of the letters |
| 0xB9C | 1024 for each font | places of 256 letters (4 bytes each), counted from 0x239C. The list ends early when a place is the same as the one before |
| 0x239C | | the letters |

A letter is stored row by row from the top. In each row a byte below 0x80 is one pixel with this colour, a byte above 0x80 skips (value − 128) pixels, and 0x80 ends the row. The colours are numbers in a small table that the program chooses. Colour 0 of it is transparent.

## Open questions and notes

- For the end of a packed frame the two readers use different signs. OpenOrion2 stops when the row is outside the picture. jslbx stops at a = 0 with b = 1000. In a picture of up to 1000 rows this comes to the same.
- If a frame doesn't begin with 1, OpenOrion2 refuses it and jslbx leaves it empty.
- jslbx knows the flag for frames that aren't packed but doesn't act on it. The fonts and the flags 0x0400 and 0x0800 rest on OpenOrion2 alone.
- jslbx reads the first 8 bytes of the package in another way: number of items (2), 0xFEAD (4), flags (2).
- Still to find: meaning of the unused number in the picture's head
- Still to find: what flag 0x2000 does

## Sources

- [`lbx.cpp`](https://github.com/nextghost/openorion2/blob/dd428f1b7c66bf758d56f8276ec644538bc73641/src/lbx.cpp)
- [`gfx.cpp`](https://github.com/nextghost/openorion2/blob/dd428f1b7c66bf758d56f8276ec644538bc73641/src/gfx.cpp)
- [`jslbx.ts`](https://github.com/widmoser/jslbx/blob/6c342b99e0e7c1c9f8876c87b9808d4b5d87b9e9/src/jslbx.ts)
