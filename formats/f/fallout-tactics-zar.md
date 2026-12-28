---
id: fallout-tactics-zar
name: "Fallout Tactics picture (ZAR)"
also_known_as: ["ZAR"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["zar"]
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

# Fallout Tactics picture (ZAR)

The basic picture of the game Fallout Tactics, with a palette, clear and half-clear pixels and a shadow. The game also puts such pictures inside its [sprites](../f/fallout-tactics-spr.md) and [tiles](../f/fallout-tactics-til.md).

## How to recognise it

The file starts with the five letters `<zar>`, a zero byte and a digit, `2`, `3` or `4`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Fallout Tactics Map Editor](https://github.com/luboshorak/fallout-tactics-map-editor) (Windows, C#) | reads them inside tiles and sprites |
| [bethesda-multitool](https://github.com/slfx77/bethesda-multitool) (C#, written with the help of AI) | reads them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [fallout-tactics.md](https://github.com/slfx77/bethesda-multitool/blob/91f0b691577a36f71be455e1bd9e4ec927d4015a/docs/formats/reference/fallout-tactics.md), description of the game's formats, written with the help of AI
- [TilFile.cs](https://github.com/luboshorak/fallout-tactics-map-editor/blob/8776c57e16c23a0eb9e8a7d397540f252a29abf1/FTFormats/Til/TilFile.cs), reader for tiles in the map editor

## Samples

None recorded yet.

## Original software

- [Fallout Tactics, demo](https://archive.org/details/FalloutTacticsDemo): 2001, `FalloutTacticsDemo.exe` (120,626,176 bytes)
- [Fallout Tactics, multiplayer demo](https://archive.org/details/ftmulti-demo): 2001, `FTMultiDemo.zip` (131,404,883 bytes)
- [Fallout Tactics, USA](https://archive.org/details/fallout-tactics-brotherhood-of-steel-usa-pc-original): March 2001, images of the three discs
- [Fallout Tactics on Steam](https://store.steampowered.com/app/38420/): sold for Windows

The files are not visible in the file lists.

## Related formats

- [Fallout Tactics sprite](../f/fallout-tactics-spr.md) and [Fallout Tactics tile](../f/fallout-tactics-til.md): hold such pictures
- [Fallout FRM animation](../f/fallout-frm.md): the pictures of the first two Fallout games

## Technical specification

From the description and the map editor's reader for tiles, which agree. Numbers are little-endian.

| Size | Meaning |
|---|---|
| 5 | `<zar>` |
| 1 | 0 |
| 1 | version, a digit |
| 1 | 0 |
| 4 | width |
| 4 | height |
| 1 | 1 when there is a palette |
| 4 | number of colours, only with a palette |
| | colours of 4 bytes. The map editor takes them as blue, green, red, alpha |
| 1 | number of the shadow colour, only in version `4` |
| 4 | size of the packed pixels |
| | packed pixels |

**Packing:** each byte is a command. The low 2 bits are the kind, the high 6 bits are the number of pixels, which may be 0.

| Kind | Bytes that follow | Pixels |
|---|---|---|
| 0 | none | clear |
| 1 | one per pixel | number of the colour |
| 2 | two per pixel | number of the colour, then its alpha |
| 3 | one per pixel | alpha of the shadow colour |

A command never goes beyond the end of its row.

In version `3` the shadow colour is number 0.

## Open questions and notes

- The map editor's reader for sprites has no byte for the shadow colour in version `4`, and it takes the lowest byte of the size for that colour. The description and the tile reader of the same program differ from that, and this page follows them.

## Sources

- Date: no source
- [fallout-tactics.md](https://github.com/slfx77/bethesda-multitool/blob/91f0b691577a36f71be455e1bd9e4ec927d4015a/docs/formats/reference/fallout-tactics.md)
- [TilFile.cs](https://github.com/luboshorak/fallout-tactics-map-editor/blob/8776c57e16c23a0eb9e8a7d397540f252a29abf1/FTFormats/Til/TilFile.cs)
