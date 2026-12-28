---
id: diablo-ii-dt1
name: "Diablo II DT1 tiles"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["dt1"]
mime_types: []
platforms: ["Windows", "Classic Mac OS"]
developers: ["Blizzard North"]
first_released: "<=2000"
date_basis: "sourced limit: the year of the game, from Paul Siramy's tutorial"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "MIME type"]
---

# Diablo II DT1 tiles

The floors, walls, roofs and shadows of the maps in the game Diablo II. Each tile is made of small blocks. A tile also says where a figure can walk and how often the tile is used.

## How to recognise it

The first 32-bit number is 7 and the second is 6. 260 zero bytes follow. The extension is `.dt1`.

## Versions and variants

Some DT1 files of the game don't start with 7 and 6. Siramy takes them for another variation of the format, perhaps an earlier one, and couldn't decode them completely.

## What opens it

| Program | What it does |
|---|---|
| [OpenDiablo2](https://github.com/OpenDiablo2/OpenDiablo2/blob/7f92c571bf04057a7fbdfb5d25a486f7d775e3c3/d2common/d2fileformats/d2dt1/dt1.go) | open copy of the game's engine (Go); its library reads and writes the format |
| [HellSpawner](https://github.com/gucio321/HellSpawner) | editor for the files of Diablo II; opens DC6, DCC, DT1 and DS1 |

## Documentation

- [DT1 file format](https://tristram-archives.github.io/diablo2_infodump/2013/just%20hosting%20these,%20Downloaded%20from%20Internet/documentation/dt1-docs-in-html/index.htm), Paul Siramy, 30 December 2002: all fields, with drawings and example code
- [OpenDiablo2: `dt1.go`](https://github.com/OpenDiablo2/OpenDiablo2/blob/7f92c571bf04057a7fbdfb5d25a486f7d775e3c3/d2common/d2fileformats/d2dt1/dt1.go)

## Samples

None recorded yet.

## Original software

- [Diablo II demo](https://archive.org/details/DiabloIiDemo) (2000), Blizzard Entertainment

## Related formats

- [Diablo II DC6 graphics](../d/diablo-ii-dc6.md) and [Diablo II DCC animation](../d/diablo-ii-dcc.md): pictures and animations of the same game
- [Diablo dungeon tiles (MIN and TIL)](../d/diablo-min-til.md): tiles of the first game

## Technical specification

From Paul Siramy's description. Numbers have the low byte first. The header has 276 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | 7 |
| 4 | 4 | 6 |
| 8 | 260 | zeros |
| 268 | 4 | number of tiles |
| 272 | 4 | place of the first tile header, 276 |

Each tile has a header of 96 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | direction |
| 4 | 2 | height of the roof |
| 6 | 1 | sound of the steps |
| 7 | 1 | 1 if the tile is animated |
| 8 | 4 | height, negative |
| 12 | 4 | width |
| 16 | 4 | zeros |
| 20 | 4 | orientation: 0 floor, 10 and 11 special, 13 shadow, 15 roof, above 15 lower walls, others walls |
| 24 | 4 | main index |
| 28 | 4 | sub index |
| 32 | 4 | how often the tile is used, or the frame if it is animated |
| 36 | 4 | not known |
| 40 | 25 | flags for the 5 by 5 small squares: where one can walk |
| 65 | 7 | zeros |
| 72 | 4 | place of the block headers |
| 76 | 4 | length of the headers and data of the blocks |
| 80 | 4 | number of blocks |
| 84 | 12 | zeros |

Each block has a header of 20 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | x |
| 2 | 2 | y |
| 4 | 2 | zeros |
| 6 | 1 | column |
| 7 | 1 | row |
| 8 | 2 | format |
| 10 | 4 | length of the data |
| 14 | 2 | zeros |
| 16 | 4 | place of the data, counted from the first block header of the tile |

In **format 1** a block is a diamond of 15 rows. They have 4, 8, 12 and so on up to 32 pixels, and then fewer again. The 256 pixels stand one after the other.

In **all other formats** a block has 32 by 32 pixels. Two bytes say how many pixels are skipped and how many follow. Two zeros end the row.

A pixel is a number in the palette of the act of the game. The palette is not in the file.

## Open questions and notes

None recorded yet.

## Sources

- [DT1 file format](https://tristram-archives.github.io/diablo2_infodump/2013/just%20hosting%20these,%20Downloaded%20from%20Internet/documentation/dt1-docs-in-html/index.htm)
- [OpenDiablo2: `dt1.go`](https://github.com/OpenDiablo2/OpenDiablo2/blob/7f92c571bf04057a7fbdfb5d25a486f7d775e3c3/d2common/d2fileformats/d2dt1/dt1.go)
