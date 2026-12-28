---
id: neo-geo-sprite-tiles
name: "Neo Geo sprite tiles"
also_known_as: ["C ROM", "SPR file"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["c1", "c2", "spr"]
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

# Neo Geo sprite tiles

The form in which SNK's Neo Geo keeps the graphics of its moving objects: tiles of 16 by 16 pixels in 16 colours. On a cartridge they lie in pairs of chips, the "C ROMs", and copies of these chips are the files `.c1`, `.c2` and so on. On a CD they are files named `.spr`.

## How to recognise it

There is no signature. The size of a `.spr` file is a multiple of 128 bytes, that of a chip a multiple of 64. Many other formats use the ending `.spr`.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| cartridge | bit planes 0 and 1 in the odd chips (C1, C3 ...), planes 2 and 3 in the even ones (C2, C4 ...) | [NeoGeo Development Wiki](https://wiki.neogeodev.org/index.php?title=Sprite_graphics_format) |
| CD | all four planes in one file, in the order 1, 0, 3, 2 | the same |

## What opens it

| Program | What it does |
|---|---|
| [retro-image](https://github.com/emoon/retro-image/blob/b6fa515f35c55508a1593f64953b8b8807c6d462/crates/retro-image/src/platform/neo_geo.rs) | draws a `.c1` with its `.c2`, or a `.spr`, as a sheet of tiles in grey |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NeoGeo Development Wiki: Sprite graphics format](https://wiki.neogeodev.org/index.php?title=Sprite_graphics_format): order of the blocks, rows and bit planes, with a decoder in pseudocode
- [NeoGeo Development Wiki: Colors](https://wiki.neogeodev.org/index.php?title=Colors): the 16 bits of a colour

## Samples

None recorded yet.

## Original software

- [The King of Fighters '95](https://archive.org/details/King_of_Fighters_95_NGCD-084_SNK_Neo_Geo_CD) (SNK, September 1995, Neo Geo CD)
- [Samurai Spirits](https://archive.org/details/NGCD-0850_SNK_Neo_Geo_CD) (SNK, 1997, Neo Geo CD), Japanese
- [Metal Slug 4](https://archive.org/details/metal-slug-4-neogeo-wad) (Neo Geo, made for the Wii's Virtual Console)

How the tiles are stored on the discs and in the Wii file was not looked at. None of them was opened for this page.

## Related formats

- [Neo Geo fix layer tiles](../n/neo-geo-fix-tiles.md): the other kind of tile on the same console
- [Neo Geo Pocket Color tile](../n/neo-geo-pocket-tile.md): SNK's hand-held console, a different form

## Technical specification

A tile has 16 by 16 pixels of 4 bits, 128 bytes in all. It is made of four blocks of 8 by 8 pixels, in this order: top right, bottom right, top left, bottom left. The rows of a block run from the top.

A row of a block has four bytes, one for each bit plane. The lowest bit of a byte is the pixel on the left.

- **Cartridge:** a tile takes 64 bytes in the odd chip and 64 at the same place in the even one. A row has two bytes in each: planes 0 and 1 in the odd chip, 2 and 3 in the even one.
- **CD:** a row has its four bytes together, in the order plane 1, 0, 3, 2.

The files hold no palette. In the console a palette has 16 colours of two bytes, taken as one word:

| Bits | Content |
|---|---|
| 15 | dark bit, the lowest bit for all three colours |
| 14, 13, 12 | the second lowest bit of red, green and blue |
| 11 to 8 | upper four bits of red |
| 7 to 4 | upper four bits of green |
| 3 to 0 | upper four bits of blue |

## Open questions and notes

The wiki only says that the rows are "stored backwards". That the lowest bit is on the left comes from the notes in retro-image, whose author compared an example tile with its original; only plane 0 was used in that example.

## Sources

- [retro-image: neo_geo.rs](https://github.com/emoon/retro-image/blob/b6fa515f35c55508a1593f64953b8b8807c6d462/crates/retro-image/src/platform/neo_geo.rs)
- Date: <https://en.wikipedia.org/wiki/Neo_Geo_(system)>
- [NeoGeo Development Wiki: Sprite graphics format](https://wiki.neogeodev.org/index.php?title=Sprite_graphics_format)
- [NeoGeo Development Wiki: Colors](https://wiki.neogeodev.org/index.php?title=Colors)
