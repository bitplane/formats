---
id: tyrian-pic
name: "Tyrian picture file"
also_known_as: ["tyrian.pic"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["pic"]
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

# Tyrian picture file

The full-screen pictures of the MS-DOS shooter Tyrian: title, menus and backdrops. All of them are in one file, `tyrian.pic`, one after another. Each is 320 × 200 pixels in 256 colours, packed with the run lengths known from PCX, but without a PCX header.

## How to recognise it

There is no signature. The file starts with a 16-bit number of pictures, followed by that many 32-bit places. The first place comes right after the table, so it is 2 + 4 × the number of pictures.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| OpenTyrian | the rebuilt game (C); `picload.c` unpacks a picture into its screen buffer |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OpenTyrian, `picload.c`](https://github.com/opentyrian/opentyrian/blob/26e40a2012903812f16aae5dd6af2be50b96b5cb/src/picload.c): the whole reader

## Samples

- [Tyrian 2.1](https://archive.org/details/TyrianV2.1SW1996EpicMegaGamesInc.Action): [`TYRIAN.PIC`](https://archive.org/download/TyrianV2.1SW1996EpicMegaGamesInc.Action/TYRIANv2.1.ZIP/TYRIAN.PIC) (365,969 bytes)
- [Tyrian 2000](https://archive.org/details/msdos_Tyrian_2000_1999): [`TYRIAN.PIC`](https://archive.org/download/msdos_Tyrian_2000_1999/Tyrian_2000_1999.zip/Tyrian20%2FTYRIAN.PIC) (367,161 bytes)

## Original software

- [Tyrian 2.1](https://archive.org/details/TyrianV2.1SW1996EpicMegaGamesInc.Action), Epic MegaGames, 1996, DOS, shareware
- [Tyrian 2000](https://archive.org/details/msdos_Tyrian_2000_1999), 1999, DOS, freeware

## Related formats

- [Tyrian sprite sheet](../t/tyrian-shp.md): the sprites of the same game
- [PCX](../p/pcx.md): uses the same run lengths

## Technical specification

Numbers are little-endian.

| Offset | Size | Meaning |
|---:|---:|---|
| 0 | 2 | number of pictures |
| 2 | 4 each | place of each picture from the start of the file |

A picture ends where the next one begins; the last one ends with the file. It has no header of its own.

**Pixels.** 320 × 200 values of one byte, from the top left, row by row:

- a byte with both upper bits set (0xC0 to 0xFF) is a repeat: its low 6 bits are the count, and the next byte is the value
- any other byte is one pixel

So a single pixel with a value of 0xC0 or more needs two bytes. Runs may go on over the end of a row. Nothing is added to the count.

**Colours.** The file holds no palettes. The program has a table that says which palette of the game's `palette.dat` belongs to which picture.

## Open questions and notes

- The game's date is only a limit for the format.
- A second source that describes this file wasn't found in one search of public code beyond copies of OpenTyrian.

## Sources

- [Wikipedia, "Tyrian (video game)"](https://en.wikipedia.org/wiki/Tyrian_%28video_game%29): maker and release date
- [OpenTyrian, `picload.c`](https://github.com/opentyrian/opentyrian/blob/26e40a2012903812f16aae5dd6af2be50b96b5cb/src/picload.c)
