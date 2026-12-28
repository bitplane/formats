---
id: fallout-frm
name: "Fallout FRM animation"
also_known_as: ["FRM", "FR0"]
kinds: ["animation", "game graphics, sprite or bitmap font"]
extensions: ["frm", "fr0", "fr1", "fr2", "fr3", "fr4", "fr5"]
mime_types: []
platforms: ["Windows", "DOS", "Classic Mac OS"]
developers: ["Interplay Productions"]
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

# Fallout FRM animation

Pictures and animations from the games Fallout and Fallout 2. One file can hold a movement in six directions, one for each side of the hexagons on the game map. Still pictures use the same format with one frame.

## How to recognise it

There is no signature. The first 4 bytes are the version, normally 00 00 00 04.

## Versions and variants

| Ending | Holds |
|---|---|
| `.frm` | one picture, or one or all six directions |
| `.fr0` to `.fr5` | one direction each |

## What opens it

| Program | What it does |
|---|---|
| [Fallout 2 Community Edition](https://github.com/alexbatalov/fallout2-ce/blob/e97087b9582f37075db347a89898887320753f8b/src/art.cc) | a free rebuild of the game that reads the files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FOnline developers, FRM](https://fodev.net/files/fo2/frm.html): the format
- Fallout 2 Community Edition, [`art.cc`](https://github.com/alexbatalov/fallout2-ce/blob/e97087b9582f37075db347a89898887320753f8b/src/art.cc) and [`art.h`](https://github.com/alexbatalov/fallout2-ce/blob/e97087b9582f37075db347a89898887320753f8b/src/art.h): the reader

## Samples

None recorded yet.

## Original software

- [Fallout, demo](https://archive.org/details/FalloutDemo): 1997, `falldemo.zip` (20,529,953 bytes)
- [Fallout Interactive Demo 1.0](https://archive.org/details/FALLOUTtmInteractiveDemo1.0): 22 April 1997
- [Fallout on Steam](https://store.steampowered.com/app/38400/): the full game, sold for Windows
- [Fallout 2](https://archive.org/details/fallout-2-1998-interplay-cd): 1998, disc image
- [Fallout 2 on Steam](https://store.steampowered.com/app/38410/): sold for Windows
- [Fallout Classic 2.0.0.7](https://archive.org/details/fallout_classic_2.0.0.7_mac_gog_20240209): for macOS, as sold by GOG
- [Fallout 2 Classic 2.0.0.4](https://archive.org/details/fallout_2_classic_2.0.0.4_mac_gog_20240223): for macOS, as sold by GOG

The files are not visible in the file lists.

## Related formats

[Fallout AAF font](../f/fallout-aaf.md) is a font format of the same games.

## Technical specification

Numbers have the high byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | version, normally 4 |
| 0x04 | 2 | frames in a second. 0 means 10 |
| 0x06 | 2 | number of the frame where the action happens, such as a shot |
| 0x08 | 2 | frames in each direction |
| 0x0A | 12 | x shift for each of the six directions, 2 bytes with sign |
| 0x16 | 12 | y shift for each direction, the same way |
| 0x22 | 24 | offset of the first frame of each direction, 4 bytes, counted from 0x3E |
| 0x3A | 4 | length of all frames together |
| 0x3E | | frames |

The directions are north-east, east, south-east, south-west, west and north-west. Directions with the same offset share their frames.

| Offset in a frame | Size | Meaning |
|---|---|---|
| 0 | 2 | width |
| 2 | 2 | height |
| 4 | 4 | width × height |
| 8 | 2 | x movement from the frame before, with sign |
| 10 | 2 | y movement, with sign |
| 12 | | pixels |

Pixels are palette numbers with one byte each, without packing or padding. The top row comes first. Number 0 is transparent. The palette is in a file of its own, usually `color.pal`.

The anchor of a frame is the middle of its bottom edge.

## Open questions and notes

- In files for one direction the length at 0x3A may still be that of all six.

## Sources

- Date: [Wikipedia, Fallout](https://en.wikipedia.org/wiki/Fallout_(video_game)): the game came out in 1997. The format is at least as old
- [FOnline developers, FRM](https://fodev.net/files/fo2/frm.html)
- [`art.cc`](https://github.com/alexbatalov/fallout2-ce/blob/e97087b9582f37075db347a89898887320753f8b/src/art.cc)
- [`art.h`](https://github.com/alexbatalov/fallout2-ce/blob/e97087b9582f37075db347a89898887320753f8b/src/art.h)
