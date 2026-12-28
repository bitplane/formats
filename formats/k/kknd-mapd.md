---
id: kknd-mapd
name: "KKnD map (MAPD)"
also_known_as: ["SCRL"]
kinds: ["game graphics, sprite or bitmap font", "raster"]
extensions: ["mapd"]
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

# KKnD map (MAPD)

Maps of the KKnD strategy games. A map is a set of layers. Each layer is a grid of square pieces, and the pixels of the pieces are in the same file. So the whole map can be drawn from this one file.

## How to recognise it

There is no signature at the start. Each layer begins with the letters `LRCS`, which is "SCRL" backwards.

## Versions and variants

| Kind | Used by | What changed |
|---|---|---|
| first | KKnD | palette with 4 bytes a colour, 4 unknown bytes before each piece |
| second | KKND2: Krossfire | one more number at the start, palette with 2 bytes a colour, a table of ground kinds in each layer |

OpenKrush tells them apart by the number of colours. It reads the file as the first kind, and if the number behind the layer places isn't 256, it takes it as the second.

## What opens it

| Program | What it does |
|---|---|
| [OpenKrush](https://github.com/IceReaper/OpenKrush) | an open rebuild of the KKnD games; reads both kinds |
| [Kknd2Extractor](https://github.com/bri1234/Kknd2Extractor) | takes pictures and maps out of the second game |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [`Mapd.cs`](https://github.com/IceReaper/OpenKrush/blob/297af4c4bc113bcd89b3f62babbe1fd427e041e6/OpenRA.Mods.OpenKrush/Assets/FileFormats/Mapd.cs) of OpenKrush: both kinds
- [`KkndFileMapd.py`](https://github.com/bri1234/Kknd2Extractor/blob/8f49e0bafe9d472aa93c736b7ccd86fbb234451e/Kknd2Reader/KkndFileMapd.py) and [`TerrainAttributes.py`](https://github.com/bri1234/Kknd2Extractor/blob/8f49e0bafe9d472aa93c736b7ccd86fbb234451e/Kknd2Reader/TerrainAttributes.py) of Kknd2Extractor: the second kind and the names of the ground kinds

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
- [KKnD BLIT picture](../k/kknd-blit.md): their still pictures

## Technical specification

All numbers have 4 bytes, low byte first, unless said otherwise.

1. Only in the second kind: a number whose meaning isn't known.
2. The number of layers.
3. For each layer, its place.
4. The number of colours.
5. The palette. First kind: red, green, blue and an unused byte. Second kind: 2 bytes, with blue in bits 0 to 4, green in bits 5 to 9 and red in bits 10 to 14.

A layer:

| Offset | Meaning |
|---|---|
| 0 | `LRCS` |
| 4 | width of a piece in pixels |
| 8 | height of a piece in pixels |
| 12 | pieces across |
| 16 | pieces down |

In the second kind three more numbers follow: the width and height of the map in pixels, and the place of the table of ground kinds. That table has one byte for each piece. Kknd2Extractor has names for the values, such as open ground, no building, road, swamp, deep water, and cliffs and slopes in eight directions. OpenKrush skips the three numbers.

Then there is one number for each piece of the layer, from the top left, row after row: the place of its pixels. 0 means that there is no piece. In the second kind the two lowest bits have to be cleared first.

A piece is width × height bytes, one palette number for each pixel, from the top left. In the first kind 4 unknown bytes come before the pixels.

Colour 0 is clear. OpenKrush draws it as a colour in the first layer of the file, and as clear in all others. Kknd2Extractor makes it clear in every layer.

## Open questions and notes

- Places are counted from the start of the archive when the map is still inside it. Kknd2Extractor subtracts the place of the file.
- The meaning of the two low bits in the piece numbers isn't known.
- The first kind was found only in OpenKrush. The two readers agree on the second.

## Sources

- [`Mapd.cs`](https://github.com/IceReaper/OpenKrush/blob/297af4c4bc113bcd89b3f62babbe1fd427e041e6/OpenRA.Mods.OpenKrush/Assets/FileFormats/Mapd.cs)
- [`KkndFileMapd.py`](https://github.com/bri1234/Kknd2Extractor/blob/8f49e0bafe9d472aa93c736b7ccd86fbb234451e/Kknd2Reader/KkndFileMapd.py)
- [`TerrainAttributes.py`](https://github.com/bri1234/Kknd2Extractor/blob/8f49e0bafe9d472aa93c736b7ccd86fbb234451e/Kknd2Reader/TerrainAttributes.py)
