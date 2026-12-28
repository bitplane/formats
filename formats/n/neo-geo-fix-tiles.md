---
id: neo-geo-fix-tiles
name: "Neo Geo fix layer tiles"
also_known_as: ["S ROM", "FIX file"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["fix", "s1"]
mime_types: []
platforms: ["Neo Geo"]
developers: ["SNK"]
first_released: ">=1990"
date_basis: "sourced limit: the year the console came out"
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

# Neo Geo fix layer tiles

The tiles of the "fix layer" of SNK's Neo Geo, a fixed picture in front of everything else that games use for text and scores. A tile has 8 by 8 pixels in 16 colours. On CD they are in files named `.fix`; a copy of the chip in a cartridge is a `.s1` file.

## How to recognise it

There is no signature. The size is a multiple of 32 bytes.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| [retro-image](https://github.com/emoon/retro-image/blob/b6fa515f35c55508a1593f64953b8b8807c6d462/crates/retro-image/src/platform/neo_geo.rs) | draws the file as a sheet of tiles in grey |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NeoGeo Development Wiki: Fix graphics format](https://wiki.neogeodev.org/index.php?title=Fix_graphics_format): order of the columns and pixels

## Samples

None recorded yet.

## Original software

- [The King of Fighters '95](https://archive.org/details/King_of_Fighters_95_NGCD-084_SNK_Neo_Geo_CD) (SNK, September 1995, Neo Geo CD)
- [Samurai Spirits](https://archive.org/details/NGCD-0850_SNK_Neo_Geo_CD) (SNK, 1997, Neo Geo CD), Japanese
- [Metal Slug 4](https://archive.org/details/metal-slug-4-neogeo-wad) (Neo Geo, made for the Wii's Virtual Console)

How the tiles are stored on the discs and in the Wii file was not looked at. None of them was opened for this page.

## Related formats

- [Neo Geo sprite tiles](../n/neo-geo-sprite-tiles.md): the tiles of the moving objects, and the form of the colours

## Technical specification

A tile has 32 bytes, two pixels in each. The byte's low half is the left pixel. The bytes run down the tile, column by column, but the right half of the tile comes first:

| Bytes | Pixels in each row |
|---|---|
| 0 to 7 | 4 and 5 |
| 8 to 15 | 6 and 7 |
| 16 to 23 | 0 and 1 |
| 24 to 31 | 2 and 3 |

Pixels are counted from 0 at the left; in each group of eight bytes the rows go from top to bottom. The file holds no palette.

## Open questions and notes

None recorded yet.

## Sources

- [retro-image: neo_geo.rs](https://github.com/emoon/retro-image/blob/b6fa515f35c55508a1593f64953b8b8807c6d462/crates/retro-image/src/platform/neo_geo.rs)
- Date: <https://en.wikipedia.org/wiki/Neo_Geo_(system)>
- [NeoGeo Development Wiki: Fix graphics format](https://wiki.neogeodev.org/index.php?title=Fix_graphics_format)
