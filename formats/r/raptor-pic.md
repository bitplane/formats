---
id: raptor-pic
name: "Raptor pictures"
also_known_as: ["GFX_PIC", "Raptor Tileset", "AGX"]
kinds: ["raster", "game graphics, sprite or bitmap font", "animation"]
extensions: ["agx", "pic", "blk"]
mime_types: []
platforms: ["DOS"]
developers: ["Cygnus Studios"]
first_released: "<=1994"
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

# Raptor pictures

The pictures of Raptor: Call of the Shadows, a DOS game from 1994 in which you fly over enemy land. They have 256 colours and are entries in the game's `.GLB` archives. One header serves for screens, ground tiles and moving things. Fonts and animations have layouts of their own.

## How to recognise it

None has a signature. The names in the archive tell what an entry is: `_PIC` and `_BLK` for pictures, `STARTG1TILES` to `ENDG1TILES` and so on for tiles, `_FNT` for fonts and `_AGX` for animations. A picture starts with a 4-byte 0 or 1, and at offset 12 has its width and height as 4-byte numbers. A tile is always 1,044 bytes long.

## Versions and variants

| Kind | Content |
|---|---|
| picture, type 1 | all pixels, row by row |
| picture, type 0 | only the solid parts, as pieces of rows |
| font | up to 256 characters of one height |
| animation (AGX) | changes to a 320 × 200 screen, one entry for each frame |

## What opens it

| Program | What it does |
|---|---|
| [raptor](https://github.com/skynettx/raptor) | the game for today's systems, made from its source. Draws all of them |
| [Camoto (libgamegraphics)](https://github.com/Malvineous/libgamegraphics) | reads and writes pictures of type 1 |
| Raptor Map Editor | runs in the browser and shows the pictures, says ModdingWiki |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- The original source, released by its author: [`GFXAPI.H`](https://github.com/skynettx/dosraptor/blob/4403569505c215c6cebe02cc3344e670499def1d/GFX/GFXAPI.H) and [`GFXAPI.C`](https://github.com/skynettx/dosraptor/blob/4403569505c215c6cebe02cc3344e670499def1d/GFX/GFXAPI.C) for pictures and fonts, [`MOVIE.C`](https://github.com/skynettx/dosraptor/blob/4403569505c215c6cebe02cc3344e670499def1d/SOURCE/MOVIE.C) for animations, [`TILE.C`](https://github.com/skynettx/dosraptor/blob/4403569505c215c6cebe02cc3344e670499def1d/SOURCE/TILE.C) for the ground
- raptor: [`movie_a.cpp`](https://github.com/skynettx/raptor/blob/746c35a256bfa2afc6732c7923be9e2e777d6bf0/src/movie_a.cpp), drawing an animation frame
- ModdingWiki: [Raptor PIC Format](https://moddingwiki.shikadi.net/wiki/Raptor_PIC_Format), [Tileset](https://moddingwiki.shikadi.net/wiki/Raptor_Tileset_Format) and [Animated Graphics](https://moddingwiki.shikadi.net/wiki/Raptor_Animated_Graphics)

## Samples

None recorded yet.

## Original software

Raptor: Call of the Shadows, published by Apogee Software. RGB Classic Games has a [page about it](https://www.classicdosgames.com/game/Raptor.html).

## Related formats

None known.

## Technical specification

Numbers are little-endian. The header of a picture has 20 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | type: 0 is pieces, 1 is a full picture |
| 4 | 4 | first option |
| 8 | 4 | second option |
| 12 | 4 | width |
| 16 | 4 | height |

The source gives the options no other name. ModdingWiki found 0 or 1 in the first, and the number of pieces in the second.

**Type 1.** Width × height bytes. When the game draws such a picture with a mask, colour 0 is clear.

**Type 0.** Pieces, each with four 4-byte numbers and then its pixels: x, y, offset, and the number of pixels. The offset is x + 320 × y. An offset of FFFFFFFF hexadecimal ends the list.

**Tiles.** Pictures of type 1 with 32 × 32 pixels.

**Fonts.** A 4-byte height, then 256 signed 2-byte positions, 256 bytes with the widths, and the pixels, a byte each. The pixels start at 772 and the positions are counted from there. A position of -1 means that there is no such character. A pixel of 0 is clear; other values are added to a colour chosen by the game, less 1.

**Animations.** Each frame is a row of blocks:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | 0 ends the frame |
| 2 | 2 | filler |
| 4 | 2 | position in the 320 × 200 screen |
| 6 | 2 | number of bytes |
| 8 | | the pixels |

The blocks are copied over what is on the screen. The first frame of an animation has one more byte at its start: the colour with which the screen is filled before. The frames are entries that follow each other in the archive.

**Palette.** `PALETTE.DAT`: 256 colours of three bytes, 0 to 63.

## Open questions and notes

- ModdingWiki reads the first two fields of an animation block as one 4-byte number, and doesn't know what the extra byte at the start is. The source shows both.
- The drawing code tests only the low two bytes of the offset that ends a type 0 picture.

## Sources

- Date: <https://en.wikipedia.org/wiki/List_of_3D_Realms_games>
- [`GFXAPI.H`](https://github.com/skynettx/dosraptor/blob/4403569505c215c6cebe02cc3344e670499def1d/GFX/GFXAPI.H)
- [`GFXAPI.C`](https://github.com/skynettx/dosraptor/blob/4403569505c215c6cebe02cc3344e670499def1d/GFX/GFXAPI.C)
- [`MOVIE.C`](https://github.com/skynettx/dosraptor/blob/4403569505c215c6cebe02cc3344e670499def1d/SOURCE/MOVIE.C)
- [`TILE.C`](https://github.com/skynettx/dosraptor/blob/4403569505c215c6cebe02cc3344e670499def1d/SOURCE/TILE.C)
- [`movie_a.cpp`](https://github.com/skynettx/raptor/blob/746c35a256bfa2afc6732c7923be9e2e777d6bf0/src/movie_a.cpp)
- [Raptor PIC Format](https://moddingwiki.shikadi.net/wiki/Raptor_PIC_Format)
- [Tileset](https://moddingwiki.shikadi.net/wiki/Raptor_Tileset_Format)
- [Animated Graphics](https://moddingwiki.shikadi.net/wiki/Raptor_Animated_Graphics)
