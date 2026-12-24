---
id: minervga-lbr
name: "MinerVGA sprite library"
also_known_as: ["MINERVGA.LBR"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["lbr"]
mime_types: []
platforms: ["DOS"]
developers: ["FrodoSoft (Harrell W. Stiles)"]
first_released: "1989"
date_basis: "sourced: MinerVGA 1.1 of 10 September 1989, notes on the original game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# MinerVGA sprite library

MinerVGA is a mining game for DOS from 1989. All its small pictures, 54 of them, are in one text file, `MINERVGA.LBR`: numbers separated by commas, as a BASIC program writes them.

## How to recognise it

The first line is `"MINER-VGASpritesLibrary",53`. The ending is also used for quite different libraries.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [MinerVGA in FreeBASIC](https://github.com/GeekRhapsody/MinerVGA) | a new version of the game that reads the original file; one of its three changes is marked as written with an AI |
| [minervga-sprites](https://github.com/VBGAMER45/minervga-sprites) | converts the library to pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Notes on the original game](https://github.com/GeekRhapsody/MinerVGA/blob/00d737cfbdb4875a63c981a269c3e4f741559232/docs/re-notes.md) and [`platform.bi`](https://github.com/GeekRhapsody/MinerVGA/blob/00d737cfbdb4875a63c981a269c3e4f741559232/port/platform.bi), the reader of the new version
- [Readme of minervga-sprites](https://github.com/VBGAMER45/minervga-sprites/blob/20a6c23f03e16893c073dd5ab32d101792078bdb/README.md), another description

## Samples

None recorded yet.

## Original software

MinerVGA 1.1 by Harrell W. Stiles (FrodoSoft), in the public domain, written in QuickBASIC 4.0.

## Related formats

None known.

## Technical specification

The number in the first line is that of the last sprite. Counting starts at 0, so there are 54.

After it comes one line for each sprite: its number, its name in quotation marks, the width 16, the height 24, and then 97 whole numbers. The line ends with a comma.

These numbers are signed 16-bit words, in the form in which QuickBASIC keeps a piece of the screen. The table counts the width and the height as the first two:

| Word | Content |
|---|---|
| 0 | width, 16 |
| 1 | height, 24 |
| 2 to 5 | row 0: one word for each of the four colour planes |
| 6 to 9 | row 1, and so on to row 23 |

Split each word into two bytes, the low one first. The first byte is for the left 8 points, the second for the right 8, and the highest bit is the leftmost point. The four planes count 1, 2, 4 and 8. Their sum is the colour of the point in the 16-colour VGA mode with 640×480 points. The last of the 97 numbers is not needed.

## Open questions and notes

None recorded yet.

## Sources

- [Notes on the original game](https://github.com/GeekRhapsody/MinerVGA/blob/00d737cfbdb4875a63c981a269c3e4f741559232/docs/re-notes.md)
- [`platform.bi`](https://github.com/GeekRhapsody/MinerVGA/blob/00d737cfbdb4875a63c981a269c3e4f741559232/port/platform.bi)
- [Readme of minervga-sprites](https://github.com/VBGAMER45/minervga-sprites/blob/20a6c23f03e16893c073dd5ab32d101792078bdb/README.md)
