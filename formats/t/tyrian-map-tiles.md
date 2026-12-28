---
id: tyrian-map-tiles
name: "Tyrian map tiles (shapes*.dat)"
also_known_as: ["shapesz.dat"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["dat"]
mime_types: []
platforms: ["DOS"]
developers: ["Eclipse Software"]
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
needs: ["date", "documentation"]
---

# Tyrian map tiles (shapes*.dat)

The tiles from which the ground of the levels in the DOS shooter Tyrian is made. Each file holds up to 600 tiles of 24 × 28 pixels. The letter at the end of the name says which set it is, and each level names its set.

## How to recognise it

There is no signature. The names are `shapes` and one letter or digit, with the ending `.dat`. Every tile takes either 1 byte or 673, so the size of a file is 600 + 672 × the number of tiles in it.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [OpenTyrian](https://github.com/opentyrian/opentyrian) (C, open source) | the rebuilt game; reads the tiles for each level |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- OpenTyrian, [`tyrian2.c`](https://github.com/opentyrian/opentyrian/blob/26e40a2012903812f16aae5dd6af2be50b96b5cb/src/tyrian2.c): loads the file; [`varz.h`](https://github.com/opentyrian/opentyrian/blob/26e40a2012903812f16aae5dd6af2be50b96b5cb/src/varz.h): size of a tile; [`backgrnd.c`](https://github.com/opentyrian/opentyrian/blob/26e40a2012903812f16aae5dd6af2be50b96b5cb/src/backgrnd.c): draws them

No second reader was searched for.

## Samples

- [Tyrian 2.1](https://archive.org/details/TyrianV2.1SW1996EpicMegaGamesInc.Action): [`SHAPESY.DAT`](https://archive.org/download/TyrianV2.1SW1996EpicMegaGamesInc.Action/TYRIANv2.1.ZIP/SHAPESY.DAT) (152,992 bytes) and [`SHAPESZ.DAT`](https://archive.org/download/TyrianV2.1SW1996EpicMegaGamesInc.Action/TYRIANv2.1.ZIP/SHAPESZ.DAT) (243,712)
- [Tyrian 2000](https://archive.org/details/msdos_Tyrian_2000_1999): five files in the folder `Tyrian20`, such as [`SHAPESW.DAT`](https://archive.org/download/msdos_Tyrian_2000_1999/Tyrian_2000_1999.zip/Tyrian20%2FSHAPESW.DAT) (172,480 bytes)

## Original software

- [Tyrian 2.1](https://archive.org/details/TyrianV2.1SW1996EpicMegaGamesInc.Action), Epic MegaGames, 1996, DOS, shareware
- [Tyrian 2000](https://archive.org/details/msdos_Tyrian_2000_1999), 1999, DOS, freeware

## Related formats

- [Tyrian sprite sheet](../t/tyrian-shp.md): ships, shots, letters and menus of the game
- [Tyrian picture file](../t/tyrian-pic.md): its full-screen pictures

## Technical specification

The file is a list of 600 tiles. Each starts with one byte. If it isn't 0, the tile is empty and nothing follows. If it is 0, 672 bytes follow: 24 × 28 pixels, one byte each, row by row from the top left.

A pixel is a number in a palette of 256 colours, which is in another file of the game. Colour 0 is clear in the two upper layers of the ground. The lowest layer is drawn without gaps.

**In a level.** The level file has three lists of 128 numbers, one for each layer, with the **high** byte first. A number counts the tiles of this file from 1. The maps of the layers then have one byte per tile, an index in the list of their layer.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Tyrian_(video_game)>
- [`tyrian2.c`](https://github.com/opentyrian/opentyrian/blob/26e40a2012903812f16aae5dd6af2be50b96b5cb/src/tyrian2.c)
- [`varz.h`](https://github.com/opentyrian/opentyrian/blob/26e40a2012903812f16aae5dd6af2be50b96b5cb/src/varz.h)
- [`backgrnd.c`](https://github.com/opentyrian/opentyrian/blob/26e40a2012903812f16aae5dd6af2be50b96b5cb/src/backgrnd.c)
