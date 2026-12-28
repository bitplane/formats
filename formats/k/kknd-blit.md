---
id: kknd-blit
name: "KKnD BLIT picture"
also_known_as: ["BLT8"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["blit"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Beam Software"]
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
needs: ["date", "samples", "documentation"]
---

# KKnD BLIT picture

Still pictures of the KKnD strategy games (Krush, Kill 'n' Destroy). One file can hold several pictures that share a palette. Nothing is packed.

## How to recognise it

The letters `8TLB` are at offset 12. They are "BLT8" written backwards.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [OpenKrush](https://github.com/IceReaper/OpenKrush) | an open rebuild of the KKnD games that shows these pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [`Blit.cs`](https://github.com/IceReaper/OpenKrush/blob/297af4c4bc113bcd89b3f62babbe1fd427e041e6/OpenRA.Mods.OpenKrush/Assets/FileFormats/Blit.cs) and [`BlitFrame.cs`](https://github.com/IceReaper/OpenKrush/blob/297af4c4bc113bcd89b3f62babbe1fd427e041e6/OpenRA.Mods.OpenKrush/Assets/FileFormats/BlitFrame.cs) of OpenKrush: the reader

## Samples

None recorded yet.

## Original software

- [KKnD demo](https://archive.org/details/kknd-demo) (Beam Software, 1997)
- [KKnD: Krush, Kill 'n' Destroy](https://archive.org/details/msdos_KKND_-_Krush_Kill_N_Destroy_1997) (1997, DOS)
- [KKnD Xtreme 1.00.000](https://archive.org/details/kknd-krush-kill-n-destroy-xtreme-us-1997-win-1.00.000) (1997, Windows)
- [KKND2: Krossfire](https://archive.org/details/kknd-2) (1998, Windows)

The demo's list of files has the archives `LEVELS/640/*.LVL` and `SPRITES.LVL`. None of them was opened for this page.

## Related formats

- [MOBD sprite (KKnD)](../k/kknd-mobd.md): the sprites of the same games
- [KKnD map (MAPD)](../k/kknd-mapd.md): the maps of the same games

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | number of pictures |
| 4 | 4 | not known |
| 8 | 4 | place of the palette |
| 12 | 4 | `8TLB` |
| 16 | 4 each | place of each picture |

The palette has 256 colours of 2 bytes: blue in bits 0 to 4, green in bits 5 to 9, red in bits 10 to 14.

Each picture:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | width |
| 4 | 4 | height |
| 8 | 4 | horizontal shift |
| 12 | 4 | vertical shift |
| 16 | width × height | pixels, one palette number each, from the top left, row after row |

The reader makes no colour clear.

## Open questions and notes

- One search of public code found no reader besides OpenKrush.
- The files lie inside the archives of the games. The reader counts places from the start of the single file; for sprites of the same games the places in the archive are counted from the start of the archive.

## Sources

- [`Blit.cs`](https://github.com/IceReaper/OpenKrush/blob/297af4c4bc113bcd89b3f62babbe1fd427e041e6/OpenRA.Mods.OpenKrush/Assets/FileFormats/Blit.cs)
- [`BlitFrame.cs`](https://github.com/IceReaper/OpenKrush/blob/297af4c4bc113bcd89b3f62babbe1fd427e041e6/OpenRA.Mods.OpenKrush/Assets/FileFormats/BlitFrame.cs)
