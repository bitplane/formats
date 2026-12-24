---
id: god-of-thunder-tiles
name: "God of Thunder tiles"
also_known_as: ["BPICS", "FACE", "HAMPIC", "OBJECTS", "ODINPIC", "OPENBACK", "OPENP", "STATUS", "STORYPIC"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["DOS"]
developers: ["Ron Davis"]
first_released: "<=1994"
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

# God of Thunder tiles

Pictures of God of Thunder (1994), an adventure game for DOS whose source code is now public. One file holds one or more pictures: the pieces of the landscape, faces, objects, the status bar and parts of the opening scene.

## How to recognise it

There is no signature. The files are inside the game's `gotres.dat`, under names such as `bpics1`, `face1`, `objects` and `status`. Reading width and height from one picture to the next has to end exactly at the end of the file.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Camoto / libgamegraphics](https://github.com/Malvineous/libgamegraphics) | reads and writes the pictures |
| [ScummVM](https://www.scummvm.org/) | plays the game from its original files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ModdingWiki: God of Thunder Tileset Format](https://moddingwiki.shikadi.net/wiki/God_of_Thunder_Tileset_Format)
- Source: the game's own drawing code in [`G_ASM.ASM`](https://github.com/SheridanR/god-of-thunder/blob/b653d06cfb665aa93f9d82ed5df74be6c02dbaa5/src/G_ASM.ASM), and Camoto's [`tls-got.cpp`](https://github.com/Malvineous/libgamegraphics/blob/8f9e0ef96e9a1731798db5651bc8daf76bd33f0c/src/tls-got.cpp)
- ScummVM, which also plays the game: [`gfx_pics.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/got/gfx/gfx_pics.cpp)

## Samples

None recorded yet.

## Original software

[God of Thunder with its source](https://sourceforge.net/projects/god-of-thunder-1994-dos-game/), given to the public domain by its author in 2020.

## Related formats

- [Hocus Pocus graphics](../h/hocus-pocus-graphics.md): pictures of another DOS game with the same order of columns

## Technical specification

Numbers are little-endian. The pictures follow each other without a list or a count. In `gotres.dat` they are packed; this is the layout after unpacking.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width divided by 4 |
| 2 | 2 | height |
| 4 | 2 | the colour that isn't drawn. The game uses only the low byte |
| 6 | width × height | pixels, one byte each, in four parts |

The first part has columns 0, 4, 8 and so on of all rows, the second columns 1, 5, 9, then 2, 6, 10 and 3, 7, 11.

One routine of the game, for the pieces of the landscape, passes over the 6 bytes and always draws 16 × 16 pixels, so each picture there takes 262 bytes. Another one leaves out colours 0 and 15 whatever the header says.

The colours are in `gotres.dat` too, in the entry `palette`.

**`gotres.dat`** starts with 256 entries of 23 bytes. Each of these 5,888 bytes is changed by XOR with a key that is 128 for the first byte and goes up by 1 with every byte, from 255 on to 0:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 9 | name |
| 9 | 4 | offset in the file |
| 13 | 4 | size in the file |
| 17 | 4 | size after unpacking |
| 21 | 2 | 0 if the data is not packed |

Packed data starts with the unpacked size and the number 1 (16 bits each). Then a control byte tells what the next eight pieces are, lowest bit first: 1 for a plain byte, 0 for a 16-bit number whose upper 4 bits plus 2 are the count and whose lower 12 bits are the distance back.

## Open questions and notes

- The year is from the text that the author published with the source.
- The layout of `gotres.dat` is from ScummVM's [`res_archive.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/got/utils/res_archive.cpp) and [`compression.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/got/utils/compression.cpp).

## Sources

- [SourceForge: God of Thunder](https://sourceforge.net/projects/god-of-thunder-1994-dos-game/) (year, author, public domain)
- [ModdingWiki: God of Thunder Tileset Format](https://moddingwiki.shikadi.net/wiki/God_of_Thunder_Tileset_Format)
- [`G_ASM.ASM`](https://github.com/SheridanR/god-of-thunder/blob/b653d06cfb665aa93f9d82ed5df74be6c02dbaa5/src/G_ASM.ASM)
- [`tls-got.cpp`](https://github.com/Malvineous/libgamegraphics/blob/8f9e0ef96e9a1731798db5651bc8daf76bd33f0c/src/tls-got.cpp)
