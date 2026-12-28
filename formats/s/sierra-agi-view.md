---
id: sierra-agi-view
name: "Sierra AGI view"
also_known_as: ["AGI VIEW resource"]
kinds: ["raster", "animation", "game graphics, sprite or bitmap font"]
extensions: ["agv"]
mime_types: []
platforms: ["DOS", "Apple II", "Amiga", "Atari ST", "Classic Mac OS", "TRS-80 Color Computer"]
developers: ["Sierra On-Line"]
first_released: ">=1984"
date_basis: "sourced limit: the year of the first version of the program"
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

# Sierra AGI view

The sprites of the adventure games that Sierra On-Line made with its Adventure Game Interpreter. A view holds one or more loops, and each loop holds one or more pictures, which Sierra calls cels. A walking person is one view, with a loop for each direction.

## How to recognise it

There is no signature. In a game the views are packed together in `VOL.0`, `VOL.1` and so on, where each entry starts with the bytes `12 34`, and `VIEWDIR` lists them. Tools save single views as `VIEW.001` or with the ending `.agv`.

## Versions and variants

| Variant | What differs |
|---|---|
| version 1 | the first two bytes hold the step size and the cycle time |
| version 2.230 | the mirror flag is in the byte with the number of cels |
| version 2.272 and later | the mirror flag is in each cel |
| Apple II, version 2 | the first two bytes are missing, the two halves of the third cel byte are swapped, and colours have other numbers |
| AGI256 | made by fans: the file starts with `0F F0`, and cels have one byte for each pixel |

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | shows the views while a game runs |
| [Qt AGI Studio](https://github.com/Deledrius/agistudio) | views and edits views |
| [WinAGI](https://github.com/AGKorson/WinAGI-GDS) | views and edits views, and saves them as `.agv` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [AGI specifications: VIEW resources](https://wiki.scummvm.org/index.php/AGI/Specifications/View), by Peter Kelly and Claudio Matsuoka, last updated in 1999: headers, packing, mirroring
- ScummVM: [`view.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/agi/view.cpp), with the differences between versions
- Qt AGI Studio: [`view.cpp`](https://github.com/Deledrius/agistudio/blob/c9beb81f48358a72d4a86154362ab241feaec507/src/view.cpp)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Sierra AGI picture](../s/sierra-agi-picture.md): the backgrounds of the same games, and how both are stored in the volume files

## Technical specification

Numbers of two bytes are little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | 1 or 2; meaning not known in version 2 |
| 1 | 1 | 1; meaning not known in version 2 |
| 2 | 1 | number of loops |
| 3 | 2 | offset of a description, 0 if there is none |
| 5 | 2 each | offset of each loop, from the start of the view |

A loop is a byte with the number of cels, then 2 bytes for each cel: its offset from the start of the loop.

A cel is:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | width; each pixel is shown two screen pixels wide |
| 1 | 1 | height |
| 2 | 1 | low 4 bits: the clear colour; bits 4–6: number of the loop that is not mirrored; bit 7: mirrored |
| 3 | | packed pixels |

Each byte of the packed pixels is a run: the high 4 bits are the colour, the low 4 bits the length. A 0 byte ends the row, and the rest of the row is clear.

Two loops can point to the same data. If bit 7 is set and the loop shown is not the one in bits 4–6, the cel is flipped left to right.

The description is plain text that ends with a 0 byte, with `0A` between lines. Close-ups of things the player carries have one.

In AGI256 views the third cel byte is the clear colour, each byte of the data is one pixel, and 0 ends a row.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Adventure_Game_Interpreter> (the engine began in 1984)
- [AGI specifications: VIEW resources](https://wiki.scummvm.org/index.php/AGI/Specifications/View)
- [`view.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/agi/view.cpp)
- [`view.cpp`](https://github.com/Deledrius/agistudio/blob/c9beb81f48358a72d4a86154362ab241feaec507/src/view.cpp)
