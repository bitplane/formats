---
id: tyrian-shp
name: "Tyrian sprite sheet"
also_known_as: ["tyrian.shp"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["shp"]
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

# Tyrian sprite sheet

Sprites of the MS-DOS shooter Tyrian: letters, faces, parts of menus, ships, shots and coins. The main file `tyrian.shp` holds twelve sheets of two different kinds. Other `.shp` files of the game hold one sheet each.

## How to recognise it

There is no signature. `tyrian.shp` starts with the 16-bit number 12 and twelve 32-bit places. A file with one sheet of the second kind starts directly with its table of 16-bit places.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| Sprite table | a width and a height for every sprite; used for letters and menus | [`sprite.c`](https://github.com/opentyrian/opentyrian/blob/26e40a2012903812f16aae5dd6af2be50b96b5cb/src/sprite.c) |
| Sheet of 12-pixel sprites | no sizes, half-byte codes; used for ships, shots and coins | [`sprite.c`](https://github.com/opentyrian/opentyrian/blob/26e40a2012903812f16aae5dd6af2be50b96b5cb/src/sprite.c) |

## What opens it

| Program | What it does |
|---|---|
| OpenTyrian | the rebuilt game (C); draws both kinds straight from the packed data |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OpenTyrian, `sprite.c`](https://github.com/opentyrian/opentyrian/blob/26e40a2012903812f16aae5dd6af2be50b96b5cb/src/sprite.c): loads the main file and draws both kinds
- [opentyrian-enhanced, `formats-spec.md`](https://github.com/Patm4nzzz/opentyrian-enhanced/blob/78a0a5a7247219ba6c1e8276bf6a3266c6cb587b/docs/formats-spec.md): notes on all of the game's files. Most commits of this repository are marked as written with an AI helper, so treat it as a weak source

## Samples

- [Tyrian 2.1](https://archive.org/details/TyrianV2.1SW1996EpicMegaGamesInc.Action): [`TYRIAN.SHP`](https://archive.org/download/TyrianV2.1SW1996EpicMegaGamesInc.Action/TYRIANv2.1.ZIP/TYRIAN.SHP) (443,871 bytes) and [`NEWSH1.SHP`](https://archive.org/download/TyrianV2.1SW1996EpicMegaGamesInc.Action/TYRIANv2.1.ZIP/NEWSH1.SHP) (29,941)
- [Tyrian 2000](https://archive.org/details/msdos_Tyrian_2000_1999): [`TYRIAN.SHP`](https://archive.org/download/msdos_Tyrian_2000_1999/Tyrian_2000_1999.zip/Tyrian20%2FTYRIAN.SHP) (505,983 bytes) and [`ESTSC.SHP`](https://archive.org/download/msdos_Tyrian_2000_1999/Tyrian_2000_1999.zip/Tyrian20%2FESTSC.SHP) (115,338)

## Original software

- [Tyrian 2.1](https://archive.org/details/TyrianV2.1SW1996EpicMegaGamesInc.Action), Epic MegaGames, 1996, DOS, shareware
- [Tyrian 2000](https://archive.org/details/msdos_Tyrian_2000_1999), 1999, DOS, freeware

## Related formats

- [Tyrian picture file](../t/tyrian-pic.md): the full-screen pictures of the same game

## Technical specification

Numbers are little-endian. Pixels are numbers into a 256-colour palette from the game's `palette.dat`.

**Main file.** A 16-bit number of sheets (12), then a 32-bit place for each. The first seven are sprite tables, the other five are sheets of 12-pixel sprites (player shots, player ships, power-ups, coins, more shots).

**Sprite table.** A 16-bit number of sprites. Each sprite starts with one byte: 0 means that the place is empty and nothing else follows. Otherwise:

| Size | Meaning |
|---:|---|
| 2 | width |
| 2 | height |
| 2 | length of the packed data |
| … | packed data |

| Code | Meaning |
|---:|---|
| 255 | the next byte is a number of clear pixels |
| 254 | go to the start of the next row |
| 253 | one clear pixel |
| 0–252 | one pixel of this colour |

When a row reaches the width, the next pixel starts a new row without a code. Rows go from top to bottom.

**Sheet of 12-pixel sprites.** A table of 16-bit places, counted from the start of the sheet. The first sprite has number 1. A sprite is a list of codes:

- 0x0F ends the sprite
- otherwise the low half of the byte is a number of clear pixels to pass first. The high half is the number of pixels that follow in the data, one byte each
- if the high half is 0, the row ends: after the clear pixels the drawing place goes down one row and back by 12 pixels

Nothing is added to either number. Larger ships are put together from four such sprites.

## Open questions and notes

- The colour numbers are often changed while drawing: the game replaces the upper half of a pixel to show one sprite in several colours.
- The ground pieces, in files such as `shapesz.dat`, are stored in another way. See [Tyrian map tiles](../t/tyrian-map-tiles.md).

## Sources

- [Wikipedia, "Tyrian (video game)"](https://en.wikipedia.org/wiki/Tyrian_%28video_game%29): maker and release date
- [OpenTyrian, `sprite.c`](https://github.com/opentyrian/opentyrian/blob/26e40a2012903812f16aae5dd6af2be50b96b5cb/src/sprite.c)
- [opentyrian-enhanced, `formats-spec.md`](https://github.com/Patm4nzzz/opentyrian-enhanced/blob/78a0a5a7247219ba6c1e8276bf6a3266c6cb587b/docs/formats-spec.md)
