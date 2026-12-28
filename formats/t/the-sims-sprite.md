---
id: the-sims-sprite
name: "The Sims sprite"
also_known_as: ["SPR#", "SPR2"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["spr#", "spr2", "flr", "wll"]
mime_types: []
platforms: ["Windows"]
developers: ["Maxis"]
first_released: "<=2000"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# The Sims sprite

The pictures of furniture and other objects in the first The Sims game and in The Sims Online. They are not loose files: they sit as resources named `SPR#` and `SPR2` inside the game's `.iff` archives, one resource with several frames.

## How to recognise it

There is no fixed text at the start. The first number (4 bytes) is a version: 502 to 505 or 1001 for `SPR#`, 1000 or 1001 for `SPR2`. The `.iff` archive around it starts with `IFF FILE 2.5:TYPE FOLLOWED BY SIZE`. The extensions `.spr#` and `.spr2` are the resource names, which Game Extractor uses when it unpacks them.

Loose `.flr` (floor) and `.wll` (wall) files are `.iff` archives under other names, with the same text at the start.

## Versions and variants

| Variant | Version number | What differs |
|---|---|---|
| `SPR#` | 502 to 505 | colours only; numbers may be big-endian |
| `SPR#` | 1001 | no table of places; each frame has its own size |
| `SPR2` | 1000 | can also hold depth and transparency for each pixel |
| `SPR2` | 1001 | the same, laid out one frame after the other |

FreeSO writes 1000 for the first game and 1001 for The Sims Online. What separates versions 502 to 505 from each other is not known. All three readers treat them alike.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows all frames of both kinds; does not write them |
| [FreeSO](https://github.com/riperiperi/FreeSO), a remake of The Sims Online (open source) | reads both kinds and writes `SPR2`; its editor shows them |
| [Niotso](https://github.com/fatbag/niotso), another remake (open source) | reads both kinds |
| Transmogrifier, also called TMog | exports the sprites as BMP files and imports them again; named by a [guide for people who make objects](https://cyndersanity.github.io/sims-legacy-mod-guide/file-reference.html) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

Two of Maxis's own documents, in archived copies:

- [Technical Notes on Object IFF File Format](https://web.archive.org/web/2023/https://linkedbyair.net/bin/The%20Sims%20Design%20Documents/117492995-The-Sims-Object-IFF-File-Format.pdf) (19 August 1999): the start of both kinds, the `SPR2` frame, its flags and codes, the palette, and part of the game's drawing code
- [Generating sprite graphics in The Sims](https://web.archive.org/web/2023/https://linkedbyair.net/bin/The%20Sims%20Design%20Documents/117493049-The-Sims-Sprite-Generation.pdf): how the artists' pictures become sprites

The source of three readers:

- [FreeSO: `SPR.cs`](https://github.com/riperiperi/FreeSO/blob/2cf94cc76082d5fac47082ed22a06284601e1a67/TSOClient/tso.files/Formats/IFF/Chunks/SPR.cs) and [`SPR2.cs`](https://github.com/riperiperi/FreeSO/blob/2cf94cc76082d5fac47082ed22a06284601e1a67/TSOClient/tso.files/Formats/IFF/Chunks/SPR2.cs): both kinds, all versions
- [Niotso: `spr.c`](https://github.com/fatbag/niotso/blob/66ce47351427fa37c683f61003e0d3aa6b84e4f7/Libraries/FileHandler/iff/spr.c) and [`spr2.c`](https://github.com/fatbag/niotso/blob/66ce47351427fa37c683f61003e0d3aa6b84e4f7/Libraries/FileHandler/iff/spr2.c): the same, with checks for bad files
- [Game Extractor: `Viewer_IFF_SPR.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_IFF_SPR.java)
- [The Sims Legacy Collection: file reference](https://cyndersanity.github.io/sims-legacy-mod-guide/file-reference.html): what the sprites are for and how an object uses them, no layout
- [FreeSO: `WorldFloorProvider.cs`](https://github.com/riperiperi/FreeSO/blob/2cf94cc76082d5fac47082ed22a06284601e1a67/TSOClient/tso.content/WorldFloorProvider.cs) and [`WorldWallProvider.cs`](https://github.com/riperiperi/FreeSO/blob/2cf94cc76082d5fac47082ed22a06284601e1a67/TSOClient/tso.content/WorldWallProvider.cs): the files with floors and walls

## Samples

- [The Sims 1.01, test version of 5 January 2000](https://archive.org/details/edith-internal-release): `.iff` archives in the folder `The Sims/Edith/GameData/Objects`, such as `AlarmClock.iff` (21,791 bytes)

## Original software

- [The Sims](https://archive.org/details/the_sims_swedish_big_box), Maxis, 2000, Windows, Swedish edition in six languages, disc image
- [The Sims 1.01, test version](https://archive.org/details/edith-internal-release), Maxis, 5 January 2000, Windows, with the maker's editor Edith. It was made for testing inside Maxis and never sold

## Related formats

- [The Sims skin mesh (SKN, BMF)](../t/the-sims-skn-bmf.md): the bodies of the people in the same game
- The `.iff` archive has only its name in common with the Amiga's IFF.

## Technical specification

`SPR2` is little-endian. Maxis's notes say that `SPR#` is always big-endian. The two remakes take either order: if the first two bytes are zero, it is big-endian, since no version needs more than two bytes.

### Start of the resource, versions 502 to 505 and 1000

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | version |
| 4 | 4 | number of frames |
| 8 | 4 | number of the palette resource |
| 12 | 4 each | place of each frame, from the start of the resource |

The colours are in another resource of the same archive, of type `PALT`, with the number given at 8. It holds a version (4 bytes), the number of colours (4 bytes), 8 bytes of zero, then red, green and blue for each colour, one byte each.

### Start of the resource, version 1001

`SPR#` has the version, the number of frames and the number of the palette, in that order. `SPR2` has the version, the number of the palette and then the number of frames. Niotso says that the number of frames is left blank, and counts the frames itself. FreeSO uses it for `SPR2`.

There is no table. In front of each frame are the number 1001 and the length of the frame (4 bytes each).

### SPR# frame

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | zero |
| 4 | 2 | height |
| 6 | 2 | width |
| 8 | | rows |

Each row starts with a code byte and a count byte.

- Code 0 or 16, with its count: a start marker. It has no pixels.
- Code 5: the end of the picture.
- Code 9: this row and the ones after it, *count* rows in all, are transparent.
- Code 4: the row has pixels. *Count* is the length of the row in bytes, with these two bytes included.

A code 4 row is made of runs, each again a code byte and a count byte:

| Code | Meaning |
|---|---|
| 1 | *count* transparent pixels |
| 2 | *count* pixels of one colour: its palette number follows, then a byte of unknown meaning |
| 3 | *count* palette numbers follow, with one more byte if the count is odd |

What is left of the row after the last run is transparent.

### SPR2 frame

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width |
| 2 | 2 | height |
| 4 | 4 | what the frame has: bit 0 colours, bit 1 depth, bit 2 transparency. Niotso takes only 1, 3 and 7 |
| 8 | 2 | number of the palette. In version 1001, 0 or `A3A3` means the one given at the start. In version 1000 FreeSO always takes the one at the start |
| 10 | 2 | palette number that counts as transparent |
| 12 | 2 | vertical place |
| 14 | 2 | horizontal place |
| 16 | | rows |

Rows and runs start with one 16-bit number: the top 3 bits are the code, the other 13 the count. Row code 4 means *count* transparent rows, never 0 or 1 of them by Maxis's notes, and 5 the end. Row code 0 means a row with pixels, and the count is its length in bytes with these two included. The runs are:

| Code | Each pixel holds |
|---|---|
| 1 | a depth byte, a palette number |
| 2 | a depth byte, a palette number, an alpha byte; one more byte at the end if the count is odd |
| 3 | nothing: *count* transparent pixels |
| 6 | a palette number; one more byte at the end if the count is odd |

A pixel is drawn if its depth is the same as or lower than what is already there. Alpha goes from 0 to 31, where 31 is opaque, according to FreeSO. Niotso and Game Extractor do not say so. Pixels without a depth get 255 where they are transparent and 0 where they are not. If a pixel stored with code 1 or 6 has the number that counts as transparent, Niotso makes it clear and FreeSO draws it.

### Floors and walls

A `.flr` file holds one floor and a `.wll` file one wall, each in three sizes. FreeSO finds the sizes by the numbers of the resources:

| File | Kind | Far | Medium | Near |
|---|---|---|---|---|
| `.flr` | `SPR2` | 1 | 257 | 513 |
| `.wll` | `SPR#` | 1 | 1793 | 2049 |

The text resource with the number 0 has the name, the price and the description of a floor. FreeSO takes the hardness of a floor from the first letter of the name of the far sprite: H, M or S. No second reader was compared for these numbers.

## Open questions and notes

- Maxis's notes give the numbering: versions below 1000 are `SPR#`, and 1000 is the first `SPR2`. They say that by 1999 `SPR#` was only used for special things such as walls and floors, and that the transparent palette number of an `SPR2` frame is probably never used for a stored pixel. They don't have version 1001.
- Beside the sprites, the archive has `DGRP` resources: lists that say which sprites make up an object for each of 4 directions and 3 sizes. They are not described here; Maxis's notes have the code that reads them.
- Game Extractor takes the start marker of an `SPR#` frame for two unknown bytes, reads only versions 502 to 505 and 1000, and accepts at most 50 frames. The two remakes have no such limit.
- Niotso notes that some frames have impossible sizes, among them the third frame of every `SPR#` in the game's `sprites.iff`. Its reader skips them.

## Sources

- [Maxis: Technical Notes on Object IFF File Format](https://web.archive.org/web/2023/https://linkedbyair.net/bin/The%20Sims%20Design%20Documents/117492995-The-Sims-Object-IFF-File-Format.pdf) and [Generating sprite graphics in The Sims](https://web.archive.org/web/2023/https://linkedbyair.net/bin/The%20Sims%20Design%20Documents/117493049-The-Sims-Sprite-Generation.pdf)
- Date: [Wikipedia: The Sims](https://en.wikipedia.org/wiki/The_Sims_(video_game)) (4 February 2000, the game's release)
- [Game Extractor: `Viewer_IFF_SPR.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_IFF_SPR.java)
- [FreeSO: `SPR.cs`](https://github.com/riperiperi/FreeSO/blob/2cf94cc76082d5fac47082ed22a06284601e1a67/TSOClient/tso.files/Formats/IFF/Chunks/SPR.cs) and [`SPR2.cs`](https://github.com/riperiperi/FreeSO/blob/2cf94cc76082d5fac47082ed22a06284601e1a67/TSOClient/tso.files/Formats/IFF/Chunks/SPR2.cs)
- [Niotso: `spr.c`](https://github.com/fatbag/niotso/blob/66ce47351427fa37c683f61003e0d3aa6b84e4f7/Libraries/FileHandler/iff/spr.c) and [`spr2.c`](https://github.com/fatbag/niotso/blob/66ce47351427fa37c683f61003e0d3aa6b84e4f7/Libraries/FileHandler/iff/spr2.c)
- [The Sims Legacy Collection: file reference](https://cyndersanity.github.io/sims-legacy-mod-guide/file-reference.html)
- [Game Extractor: `Plugin_IFF.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_IFF.java), the archive
- [FreeSO: `WorldFloorProvider.cs`](https://github.com/riperiperi/FreeSO/blob/2cf94cc76082d5fac47082ed22a06284601e1a67/TSOClient/tso.content/WorldFloorProvider.cs)
- [`WorldWallProvider.cs`](https://github.com/riperiperi/FreeSO/blob/2cf94cc76082d5fac47082ed22a06284601e1a67/TSOClient/tso.content/WorldWallProvider.cs)
