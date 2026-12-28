---
id: rollercoaster-tycoon-g1
name: "RollerCoaster Tycoon graphics file (g1.dat)"
also_known_as: ["RCT G1", "CSG1"]
kinds: ["raster", "game graphics, sprite or bitmap font", "document, catalogue or container"]
extensions: ["dat"]
mime_types: []
platforms: ["Windows", "Android", "iOS"]
developers: ["Chris Sawyer"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "documentation"]
---

# RollerCoaster Tycoon graphics file (g1.dat)

The file with all pictures of a RollerCoaster Tycoon game: buildings, rides, guests, buttons and letters. It holds a list of thousands of small pictures with 8 bits per pixel, and also the palettes. Most pictures are stored in a way that leaves out the clear parts.

## How to recognise it

There is no signature. In `g1.dat` the first number is the number of pictures and the second the number of bytes after the list. So the file length is 8 + 16 × the first number + the second.

## Versions and variants

- **`g1.dat`** of RollerCoaster Tycoon 2: list and pictures in one file
- **`csg1i.dat` and `csg1.dat`** of the first game: the list alone, without the two numbers, and the pictures alone. OpenRCT2 gets the number of pictures from the length of the list.
- **`g1.dat`** of RollerCoaster Tycoon Classic: as in the second game, but with more pictures in between, so that the numbers of the pictures differ

## What opens it

| Program | What it does |
|---|---|
| [OpenRCT2](https://github.com/OpenRCT2/OpenRCT2) | reads all three kinds to draw the game; 4 of 300 commits that were read are marked as written with the help of an AI |
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | takes the pictures out of the file of RollerCoaster Tycoon Classic and shows them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OpenRCT2, `G1Element.h`](https://github.com/OpenRCT2/OpenRCT2/blob/11d39b91abf1999e3b2f0aae0241c71f09acb2f2/src/openrct2/drawing/G1Element.h): the header, the entries and the flags
- [OpenRCT2, `Drawing.Sprite.RLE.cpp`](https://github.com/OpenRCT2/OpenRCT2/blob/11d39b91abf1999e3b2f0aae0241c71f09acb2f2/src/openrct2/drawing/Drawing.Sprite.RLE.cpp): how packed pictures are read
- [OpenRCT2, `Drawing.Sprite.cpp`](https://github.com/OpenRCT2/OpenRCT2/blob/11d39b91abf1999e3b2f0aae0241c71f09acb2f2/src/openrct2/drawing/Drawing.Sprite.cpp): how the files are loaded, and the differences between the games
- [Game Extractor, `Viewer_DAT_66_BITMAP.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DAT_66_BITMAP.java): palettes, plain and packed pictures

## Samples

- [RollerCoaster Tycoon 1 and 2, installed](https://archive.org/details/openrct2-game-files): in `OpenRCT2 Files.zip`, `Rollercoaster Tycoon 2/Data/g1.dat` and `RollerCoaster Tycoon Deluxe/Data/CSG1.DAT`

## Original software

- [RollerCoaster Tycoon](https://archive.org/details/rollercoaster-tycoon-1999-infogrames-microprose-cd-alt-1) (MicroProse, 1999, Windows)
- [RollerCoaster Tycoon 2](https://archive.org/details/rollercoastertycoon2usarerelease) (2002, Windows): the American version, later edition
- [RollerCoaster Tycoon 2: Time Twister](https://archive.org/details/rollercoastertycoon2timetwisteratari) (2003, Windows): an addition to the game
- [RollerCoaster Tycoon Classic](https://archive.org/details/RCTC_SETUPDISK) (2017, Windows): the setup disc

## Related formats

- [RollerCoaster Tycoon TP4](../r/rollercoaster-tycoon-tp4.md): the pictures of the tracks in the same games

## Technical specification

Numbers have the low byte first.

The header is the number of entries (4 bytes) and the number of bytes of the pictures (4 bytes). Then one entry of 16 bytes for each picture:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | offset of the picture, counted from the end of the list |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | 2 | how far to move the picture to the right, with a sign |
| 10 | 2 | how far to move it down, with a sign |
| 12 | 2 | flags |
| 14 | 2 | how many entries back the smaller version of this picture is |

**Flags:** 1 has clear parts, 4 packed, 8 palette, 16 has a smaller version for the zoomed-out view, 32 isn't drawn when zoomed out. The meaning of 2 isn't given.

**Plain picture:** one colour number for each pixel, top row first. If the picture has clear parts, one colour number stands for them; see the open questions.

**Packed picture:** it starts with one offset of 2 bytes for each row, counted from the start of the picture. A row is made of runs:

1. one byte: the lower 7 bits are the number of pixels n, and the top bit is set in the last run of the row
2. one byte: the column where the run starts, counted from 0 at the left edge
3. n colour numbers

All pixels that no run covers are clear.

**Palette:** the entry gives the number of colours as its width, and the first colour to change as its horizontal move. Each colour has 3 bytes: blue, green, red.

## Open questions and notes

- Game Extractor uses only 6 bits for the number of pixels in a run, OpenRCT2 7.
- Which colour number is the clear one: a comment in OpenRCT2 says 255 (0xFF), its drawing code uses 0.
- A run starts at column 255 at most, because its start is one byte.

## Sources

- Date: no source
- [OpenRCT2, `G1Element.h`](https://github.com/OpenRCT2/OpenRCT2/blob/11d39b91abf1999e3b2f0aae0241c71f09acb2f2/src/openrct2/drawing/G1Element.h)
- [OpenRCT2, `Drawing.Sprite.RLE.cpp`](https://github.com/OpenRCT2/OpenRCT2/blob/11d39b91abf1999e3b2f0aae0241c71f09acb2f2/src/openrct2/drawing/Drawing.Sprite.RLE.cpp)
- [OpenRCT2, `Drawing.Sprite.cpp`](https://github.com/OpenRCT2/OpenRCT2/blob/11d39b91abf1999e3b2f0aae0241c71f09acb2f2/src/openrct2/drawing/Drawing.Sprite.cpp)
- [Game Extractor, `Viewer_DAT_66_BITMAP.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DAT_66_BITMAP.java)
