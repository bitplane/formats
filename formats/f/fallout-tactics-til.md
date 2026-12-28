---
id: fallout-tactics-til
name: "Fallout Tactics tile"
also_known_as: ["TIL"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["til"]
mime_types: []
platforms: ["Windows"]
developers: ["Micro Forté"]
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
needs: ["date", "samples"]
---

# Fallout Tactics tile

A piece of floor, wall or roof in the game Fallout Tactics, with its size in the game world and one or more [ZAR pictures](../f/fallout-tactics-zar.md).

## How to recognise it

The file starts with the six letters `<tile>` and a zero byte.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Fallout Tactics Map Editor](https://github.com/luboshorak/fallout-tactics-map-editor) (Windows, C#) | shows them |
| [bethesda-multitool](https://github.com/slfx77/bethesda-multitool) (C#, written with the help of AI) | reads them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [fallout-tactics.md](https://github.com/slfx77/bethesda-multitool/blob/91f0b691577a36f71be455e1bd9e4ec927d4015a/docs/formats/reference/fallout-tactics.md), description of the game's formats, written with the help of AI
- [TilFile.cs](https://github.com/luboshorak/fallout-tactics-map-editor/blob/8776c57e16c23a0eb9e8a7d397540f252a29abf1/FTFormats/Til/TilFile.cs), reader in the map editor

## Samples

None recorded yet.

## Original software

- [Fallout Tactics, demo](https://archive.org/details/FalloutTacticsDemo): 2001, `FalloutTacticsDemo.exe` (120,626,176 bytes)
- [Fallout Tactics, multiplayer demo](https://archive.org/details/ftmulti-demo): 2001, `FTMultiDemo.zip` (131,404,883 bytes)
- [Fallout Tactics, USA](https://archive.org/details/fallout-tactics-brotherhood-of-steel-usa-pc-original): March 2001, images of the three discs
- [Fallout Tactics on Steam](https://store.steampowered.com/app/38420/): sold for Windows

The files are not visible in the file lists.

## Related formats

- [Fallout Tactics picture (ZAR)](../f/fallout-tactics-zar.md): the pictures inside

## Technical specification

From the description and the map editor's reader. Numbers are little-endian.

| Size | Meaning |
|---|---|
| 7 | `<tile>` and 0 |
| 2 | version: the digit `6`, `7` or `9`, or others. In the version "10" one more zero byte follows |
| 3 | size in the game world: z, y, x |
| 8 | offset x and y, 32 bits each |
| 8 | size of the picture, width and height |
| 1 | kind: 0 wall, 1 floor, 2 object, 3 stairs, 4 roof |
| 1 | material: 0 stone, 1 gravel, 2 metal, 3 wood, 4 water, 5 snow |
| | flags: 4 bytes in version `6`, 3 in `7`, 2 in `8`, 1 in `9`, 2 in "10" |
| 10 | `<tiledata>` |
| 3 | 0, `1`, 0 |
| 4 | number of pictures |

For each picture there is a ZAR and then its offset, x and y, 32 bits each. A tile with several pictures is animated. According to the description one more palette for all of them follows at the end, the same as that of each picture.

In version "10" the flags are a 16-bit number: bit 0 ethereal, 2 window, 3 cover, 4 can be climbed, 5 no shadow, 7 invisible, 10 no alpha, 11 trellis. In versions `6` to `8` the first byte has no use.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [fallout-tactics.md](https://github.com/slfx77/bethesda-multitool/blob/91f0b691577a36f71be455e1bd9e4ec927d4015a/docs/formats/reference/fallout-tactics.md)
- [TilFile.cs](https://github.com/luboshorak/fallout-tactics-map-editor/blob/8776c57e16c23a0eb9e8a7d397540f252a29abf1/FTFormats/Til/TilFile.cs)
