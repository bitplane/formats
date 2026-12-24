---
id: westwood-vcn
name: "Westwood VCN"
also_known_as: ["Eye of the Beholder VCN", "ECN", "ECB", "VCC", "VCF"]
kinds: ["raster", "game graphics, sprite or bitmap font", "texture"]
extensions: ["vcn", "vcc", "vcf", "ecn", "ecb"]
mime_types: []
platforms: ["DOS", "Amiga", "NEC PC-98", "FM Towns"]
developers: ["Westwood Studios"]
first_released: "<=1991"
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

# Westwood VCN

The small pieces, 8 × 8 pixels each, from which three games by Westwood Studios build the walls, floors and ceilings of their dungeons: Eye of the Beholder (1991), its sequel The Legend of Darkmoon (1991) and Lands of Lore (1993). A second file, `.VMP`, says which piece goes where in the view. The two always belong together.

## How to recognise it

There is no signature. On the PC the file is packed in the same way as a [CPS picture](../w/westwood-cps.md), so its first bytes are that header. The unpacked data starts with the number of pieces, and the pieces fill the end of the file.

## Versions and variants

| Files | Pixels of a piece | What stands before the pieces |
|---|---|---|
| `.VCN`, Eye of the Beholder I and II for DOS | 32 bytes, 4 bits each | count and two tables of 16 colours |
| `.ECN` and `.ECB`, the first game with EGA and CGA colours | 32 bytes, 4 bits each | the same; ScummVM doesn't use the tables with EGA |
| `.VCN`, both games for the Amiga | 40 bytes, 5 bit planes | count and 16 colours |
| `.VCC`, the second game for the FM Towns | 64 bytes, 8 bits each | not looked into |
| `.VCN`, Lands of Lore with 256 colours | 32 bytes, 4 bits each | count, a table for each piece, colour table, palette |
| `.VCN` and `.VCF`, Lands of Lore with 16 colours (PC-98) | 32 bytes, 4 bits each | only the count. `.VCF` has the pieces for floor and ceiling |

The ModdingWiki says that the files of the first game's demo aren't packed. ScummVM also reads pieces from the versions for the PC-98 and the Sega CD.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) (runs the games) | loads all the kinds in the table to draw the dungeon; doesn't show or export the pieces by themselves |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ModdingWiki: Eye of the Beholder VCN Format](https://moddingwiki.shikadi.net/wiki/Eye_of_the_Beholder_VCN_Format): the DOS and Amiga files, and how `.VMP` uses them
- [The older wiki page on VCN (archived copy)](https://web.archive.org/web/20180521003835/http://eob.wikispaces.com/eob.vcn): the DOS, Amiga and Lands of Lore layouts
- Source: ScummVM's [`scene_eob.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/kyra/engine/scene_eob.cpp) (Eye of the Beholder) and [`scene_lol.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/kyra/engine/scene_lol.cpp) (Lands of Lore)

## Samples

None recorded yet.

## Original software

- Eye of the Beholder and Eye of the Beholder II by Westwood Studios, published by SSI
- Lands of Lore: The Throne of Chaos by Westwood Studios

## Related formats

- [Westwood CPS](../w/westwood-cps.md): the pictures of the same games. `.VCN` uses the same packing
- [Westwood SHP](../w/westwood-shp.md), [Westwood WSA](../w/westwood-wsa.md): moving figures and animations from Westwood's games

## Technical specification

Unpack the file first (see [Westwood CPS](../w/westwood-cps.md)). Numbers are little-endian.

**Eye of the Beholder, DOS**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of pieces |
| 2 | 16 | colours for the background: for each of the 16 values, the colour in the palette of the level |
| 18 | 16 | colours for the walls, in the same way |
| 34 | 32 each | pieces, row by row, 4 bytes a row. The high half of a byte is the left pixel |

In walls, value 0 is clear. The first piece is empty; the pieces of the background come next, then those of the 6 kinds of wall. The palette is a separate `.PAL` file, and the `.INF` file of the level names all three files.

**Eye of the Beholder, Amiga**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of pieces |
| 2 | 32 | 16 colours, 2 bytes each: 4 bits each of red, green and blue |
| 34 | 40 each | pieces: 5 planes of 8 bytes, one byte a row |

In the first game, entry *i* takes the place of colour *i* + 1 in the palette from `INVENT.CPS`, unless it is 0. The second game has a separate palette of 32 colours.

**Lands of Lore, 256 colours**

| Size | Meaning |
|---|---|
| 2 | number of pieces, *n* |
| *n* | for each piece, which of 8 groups of colours it uses |
| 128 | the 8 groups, 16 colours each: for each of the 16 values, the colour in the palette |
| 384 | palette: 128 colours, a byte each for red, green and blue, 0 to 63 |
| 32 each | pieces, as in the DOS files above |

**Placing the pieces**

The `.VMP` file starts with the number of its entries (2 bytes). Each entry is 2 bytes with the number of a piece in its low 14 bits. Bit 4000 (hex) means that the piece is mirrored from left to right.

## Open questions and notes

- ScummVM reads the count of the Amiga files as little-endian too, unlike most numbers in Amiga files.
- The date is that of the first game.

## Sources

- Dates: <https://en.wikipedia.org/wiki/Eye_of_the_Beholder_(video_game)> and <https://en.wikipedia.org/wiki/Lands_of_Lore:_The_Throne_of_Chaos>
- [`eob.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/kyra/engine/eob.cpp) and [`darkmoon.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/kyra/engine/darkmoon.cpp) (endings for each kind of computer)
- [ModdingWiki: Eye of the Beholder VCN Format](https://moddingwiki.shikadi.net/wiki/Eye_of_the_Beholder_VCN_Format)
- [The older wiki page on VCN (archived copy)](https://web.archive.org/web/20180521003835/http://eob.wikispaces.com/eob.vcn)
- [`scene_eob.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/kyra/engine/scene_eob.cpp)
- [`scene_lol.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/kyra/engine/scene_lol.cpp)
