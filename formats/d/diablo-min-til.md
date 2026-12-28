---
id: diablo-min-til
name: "Diablo dungeon tiles (MIN and TIL)"
also_known_as: ["level tiles", "dungeon pieces"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["min", "til"]
mime_types: []
platforms: ["Windows", "Classic Mac OS"]
developers: ["Blizzard North"]
first_released: "<=1997"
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

# Diablo dungeon tiles (MIN and TIL)

Two tables that put together the floors and walls of Diablo from small pieces. The pieces are frames in the [CEL](../d/diablo-cel.md) file of the same level. A MIN file stacks them into columns, and a TIL file puts four columns together to a tile.

## How to recognise it

Neither file has a signature. They belong together by name: `l1.min`, `l1.til` and `l1.cel`, and `town` for the village.

## Versions and variants

| Level | Pieces in a column | Size of a column | Size of a tile |
|---|---|---|---|
| Dungeon, Catacombs, Caves, Nest, Crypt | 10 | 64 × 160 | 128 × 192 |
| Town, Hell | 16 | 64 × 256 | 128 × 288 |

## What opens it

| Program | What it does |
|---|---|
| [DevilutionX](https://github.com/diasurgical/devilutionX) | an open rebuild of the game that reads the tables. Its repository has files for AI helpers (`CLAUDE.md`, `AGENTS.md`), and some commits are marked as written with one |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [MIN and TIL](https://github.com/savagesteel/d1-file-formats/blob/e559ddea32cd8a887ccbf0b9cfda5494ce443604/PC-Mac/MIN-TIL.md), by savagesteel: both tables with drawings
- [`gendung.cpp`](https://github.com/diasurgical/devilutionX/blob/9c2c9388771be059df9e2ffd4c8fae636cd26199/Source/levels/gendung.cpp) of DevilutionX: how the game uses the four numbers of a tile

## Samples

None recorded yet.

## Original software

- [Diablo](https://archive.org/details/Diablo_Windows_95_CD-ROM_Blizzard_Entertainment_1996), the CD-ROM of December 1996, for Windows
- [Diablo, pre-release demo](https://archive.org/details/diablo-pre-release-demo), August 1996, for Windows
- [Diablo, demo](https://archive.org/details/Diablo_1020), 1996, for Windows
- [Diablo](https://archive.org/details/Blizzard_Diablo_Win95NT_Mac_2000_Eng), an edition of 2000, for Windows and Classic Mac OS

The files of the game stand inside its archive `DIABDAT.MPQ`.

## Related formats

- [Diablo CEL graphics](../d/diablo-cel.md): the pieces themselves

## Technical specification

Both files are only a list of 2-byte numbers, low byte first.

### MIN

Each column has 10 or 16 numbers. The pieces are 32 × 32 pixels, two next to each other, from the top left to the bottom right.

| Bits | Meaning |
|---|---|
| 0–11 | number of the frame in the CEL file, counted from 1; 0 leaves the place empty |
| 12–15 | shape of the frame, 0 to 5; the [Diablo CEL graphics](../d/diablo-cel.md) page has the shapes |

### TIL

Each tile has 4 numbers of columns, counted from 0. They are drawn at:

| Number | x | y |
|---|---|---|
| 1 | 32 | 0 |
| 2 | 64 | 16 |
| 3 | 0 | 16 |
| 4 | 32 | 32 |

## Open questions and notes

- The game counts its columns from 1, so its own tools add 1 to each number in a TIL file.

## Sources

- <https://en.wikipedia.org/wiki/Diablo_(video_game)>: year of the game
- [MIN and TIL](https://github.com/savagesteel/d1-file-formats/blob/e559ddea32cd8a887ccbf0b9cfda5494ce443604/PC-Mac/MIN-TIL.md)
- [`gendung.cpp`](https://github.com/diasurgical/devilutionX/blob/9c2c9388771be059df9e2ffd4c8fae636cd26199/Source/levels/gendung.cpp)
