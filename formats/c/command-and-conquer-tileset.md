---
id: command-and-conquer-tileset
name: "Command & Conquer tileset"
also_known_as: ["icon set", "TMP"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["tem", "win", "des", "sno", "int"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Westwood Studios"]
first_released: "<=1995"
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

# Command & Conquer tileset

A piece of ground for the maps of the strategy games Command & Conquer and Command & Conquer: Red Alert, such as a cliff or a bend of a river. It is cut into squares of 24x24 pixels with 256 colours. The game's own source code calls such a file an icon set.

## How to recognise it

There is no signature, but the header is easy to test. The first four bytes are `18 00 18 00` (24 and 24).

| Game | File size is at | Four zero bytes at | Fixed bytes |
|---|---|---|---|
| Command & Conquer | 8 | 16 | `FF FF 1A 0D` at 20 |
| Red Alert | 12 | 20 | `73 2C` at 26 |

## Versions and variants

| | Command & Conquer (1995) | Red Alert (1996) |
|---|---|---|
| Header | 32 bytes | 40 bytes |
| Size of the whole piece | not in the file | in the header |
| Kind of ground for each square | not in the file | in the file |

The extension says which set of maps the file is for: `.tem` temperate, `.win` winter, `.des` desert, `.sno` snow, `.int` inside a building.

## What opens it

| Program | What it does |
|---|---|
| [Engie File Converter](https://github.com/Nyerguds/EngieFileConverter) (open source, Windows) | reads and writes both |
| [OpenRA](https://www.openra.net/) (open source) | a new engine for these games; reads both |

ModdingWiki also names XCC Mixer (reads), and Mix Manager and RAMix, old DOS programs that convert to and from PCX.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Red Alert's own source code: `TILE.H`](https://github.com/electronicarts/CnC_Red_Alert/blob/0dc09bb1d6188d1ec79ab4765b22a48b75ffee32/WIN32LIB/INCLUDE/TILE.H) has both headers. The one for the first game is there too, switched off
- ModdingWiki: [Command & Conquer](https://moddingwiki.shikadi.net/wiki/Command_%26_Conquer_Tileset_Format) and [Red Alert](https://moddingwiki.shikadi.net/wiki/Command_%26_Conquer:_Red_Alert_Tileset_Format)
- Engie File Converter: [`FileTilesetWwCc1PC.cs`](https://github.com/Nyerguds/EngieFileConverter/blob/215f3779028c653f50221e5cd0da04ecee76d054/EngieFileConverter/Domain/FileTypes/Westwood/FileTilesetWwCc1PC.cs) and [`FileTilesetWwRA1.cs`](https://github.com/Nyerguds/EngieFileConverter/blob/215f3779028c653f50221e5cd0da04ecee76d054/EngieFileConverter/Domain/FileTypes/Westwood/FileTilesetWwRA1.cs)
- OpenRA: [`TmpTDLoader.cs`](https://github.com/OpenRA/OpenRA/blob/858393b16c9510b799ed183bdbea8d15aadd420f/OpenRA.Mods.Cnc/SpriteLoaders/TmpTDLoader.cs) and [`TmpRALoader.cs`](https://github.com/OpenRA/OpenRA/blob/858393b16c9510b799ed183bdbea8d15aadd420f/OpenRA.Mods.Cnc/SpriteLoaders/TmpRALoader.cs)

## Samples

None recorded yet.

## Original software

- [Command & Conquer, demo](https://archive.org/details/CommandConquerDemo), Westwood Studios, October 1995, for DOS
- [Command & Conquer](https://archive.org/details/command-conquer-1), 1995, the CD, for DOS
- [Command & Conquer: Red Alert, demo](https://archive.org/details/CommandConquerRedAlert_1020), 1996

None of them was opened for this page. The tiles stand inside the `.MIX` files, such as `DEMO.MIX` and `DESERT.MIX`.

## Related formats

- [Westwood SHP](../w/westwood-shp.md), [Westwood CPS](../w/westwood-cps.md) and [Westwood WSA](../w/westwood-wsa.md): other pictures of the same games
- [Westwood isometric tileset](../w/westwood-isometric-tileset.md) is the tile set of the later isometric games, Tiberian Sun and Red Alert 2.

## Technical specification

Numbers are low byte first. The places are counted from the start of the file.

| C&C | Red Alert | Size | Meaning |
|---|---|---|---|
| 0 | 0 | 2 | width of a square, 24 |
| 2 | 2 | 2 | height of a square, 24 |
| 4 | 4 | 2 | number of squares, empty ones included |
| 6 | 6 | 2 | 0; used by the game in memory |
| | 8 | 2 | width of the piece in squares |
| | 10 | 2 | height of the piece in squares |
| 8 | 12 | 4 | size of the file |
| 12 | 16 | 4 | where the pictures start |
| 16 | 20 | 4 | where a palette starts; 0, not used |
| 20 | 24 | 4 | where colour tables start; not used, and has a value that makes no sense as a place |
| 24 | 28 | 4 | where a list of flags for clear pixels starts, a byte for each picture; all 0 |
| | 32 | 4 | where the list of ground kinds starts, a byte for each square |
| 28 | 36 | 4 | where the map starts, a byte for each square |

**The map** gives the number of the picture for each square, row by row. `FF` is an empty square. Two squares can use the same picture. The number of pictures isn't written down: it is the highest number in the map plus one.

**A picture** is 576 bytes, one for each pixel, rows from the top. The colours are in a separate palette file for each set of maps.

**Size of the piece.** For the first game it is only in the program. In Red Alert, a size of 1x1 with more than one square means that the squares are different versions of the same ground.

**Kinds of ground** (Red Alert): 6 beach, 8 rock, 9 road, 10 water, 11 river, 14 rough. All others count as clear; 3 is the usual value, and 0 stands for an empty square.

## Open questions and notes

- ModdingWiki says that the unused value at offset 24 of a Red Alert file is always `0D1AFFFF`, as in the first game. OpenRA tests for `2C73` in its upper half, and Engie File Converter's source says `2C730F` and a changing last byte.
- Dune II, an earlier game, has [an older kind of icon set](../w/westwood-icn.md), with 16 colours and tables to change them.

## Sources

Wikipedia: [Command & Conquer](https://en.wikipedia.org/wiki/Command_%26_Conquer_(1995_video_game)) and [Red Alert](https://en.wikipedia.org/wiki/Command_%26_Conquer:_Red_Alert) (years)
- [Red Alert's own source code: `TILE.H`](https://github.com/electronicarts/CnC_Red_Alert/blob/0dc09bb1d6188d1ec79ab4765b22a48b75ffee32/WIN32LIB/INCLUDE/TILE.H)
- [Command & Conquer](https://moddingwiki.shikadi.net/wiki/Command_%26_Conquer_Tileset_Format)
- [Red Alert](https://moddingwiki.shikadi.net/wiki/Command_%26_Conquer:_Red_Alert_Tileset_Format)
- [`FileTilesetWwCc1PC.cs`](https://github.com/Nyerguds/EngieFileConverter/blob/215f3779028c653f50221e5cd0da04ecee76d054/EngieFileConverter/Domain/FileTypes/Westwood/FileTilesetWwCc1PC.cs)
- [`FileTilesetWwRA1.cs`](https://github.com/Nyerguds/EngieFileConverter/blob/215f3779028c653f50221e5cd0da04ecee76d054/EngieFileConverter/Domain/FileTypes/Westwood/FileTilesetWwRA1.cs)
- [`TmpTDLoader.cs`](https://github.com/OpenRA/OpenRA/blob/858393b16c9510b799ed183bdbea8d15aadd420f/OpenRA.Mods.Cnc/SpriteLoaders/TmpTDLoader.cs)
- [`TmpRALoader.cs`](https://github.com/OpenRA/OpenRA/blob/858393b16c9510b799ed183bdbea8d15aadd420f/OpenRA.Mods.Cnc/SpriteLoaders/TmpRALoader.cs)
