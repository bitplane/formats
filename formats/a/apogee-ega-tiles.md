---
id: apogee-ega-tiles
name: "Apogee EGA tiles (Cosmo, Major Stryker, Duke Nukem II)"
also_known_as: ["Cosmo tileset", "Major Stryker tileset"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["mni", "dr1", "dr2", "dr3"]
mime_types: []
platforms: ["DOS"]
developers: ["Apogee Software"]
first_released: "<=1992"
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

# Apogee EGA tiles (Cosmo, Major Stryker, Duke Nukem II)

Small 16-colour squares in one long row. Three DOS games by Apogee store nearly all their graphics this way: Cosmo's Cosmic Adventure, Major Stryker and Duke Nukem II. Larger figures and backgrounds are put together from the squares.

## How to recognise it

There is no header or signature. The game's file names are the guide, and the size: a file of plain 8x8 squares is a multiple of 32 bytes, one with masks a multiple of 40.

## Versions and variants

**Cosmo's Cosmic Adventure** (1992), all 8x8:

| File | Mask | Holds |
|---|---|---|
| `ACTORS.MNI` | yes | creatures and things |
| `BD*.MNI` | no | backdrops |
| `CARTOON.MNI` | yes | pictures for the menus and the story |
| `FONTS.MNI` | yes, turned round | letters |
| `MASKTILE.MNI` | yes | map squares with clear parts |
| `PLAYERS.MNI` | yes | the player |
| `STATUS.MNI` | no | status bar |
| `TILES.MNI` | no | map squares |

**Major Stryker** (1993), 16x16 unless noted:

| File | Planes |
|---|---|
| `TZONE*`, `*BD`, `*BK*` and other backdrops, `XINTROB`, `BORDERP`, `FINAL*` | colours only |
| `MSKZON*`, `ACTORS*`, `XINTRO`, `XMSK` | mask and colours |
| `FONTBACK` (8x8) | mask and colours |
| `FONTDR` (89 squares of 8x8, then 89 of 16x16), `KISS` | mask only |

**Duke Nukem II** (1993): `DROP*.MNI` are backdrops of 40x25 squares, and `ACTORS.MNI` has figures with masks, and also some letters with a mask and only one more plane. The map squares are in [CZone files](../d/duke-nukem-ii-czone.md).

## What opens it

| Program | What it does |
|---|---|
| [libgamegraphics](https://github.com/Malvineous/libgamegraphics) (open source; used by Camoto) | reads and writes the Cosmo and Major Stryker files |
| [Cosmore](https://github.com/smitelli/cosmore) (open source) | Cosmo's Cosmic Adventure, written again from the original program |
| [RigelEngine](https://github.com/lethal-guitar/RigelEngine) (open source) | a new engine for Duke Nukem II; reads its files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Cosmodoc: Tile Image Format](https://cosmodoc.org/topics/tile-image-format/): the best description, with drawings, for Cosmo
- [ModdingWiki: Cosmo Tileset Format](https://moddingwiki.shikadi.net/wiki/Cosmo_Tileset_Format): with a list of the files of Cosmo and Duke Nukem II
- [ModdingWiki: Major Stryker Tileset Format](https://moddingwiki.shikadi.net/wiki/Major_Stryker_Tileset_Format): with a list of files
- [libgamegraphics: `tls-cosmo.cpp`](https://github.com/Malvineous/libgamegraphics/blob/8f9e0ef96e9a1731798db5651bc8daf76bd33f0c/src/tls-cosmo.cpp)
- [RigelEngine: `ega_image_decoder.cpp`](https://github.com/lethal-guitar/RigelEngine/blob/30afeff8f0b105eac77ee0a2fbd54b06e1a49b60/src/assets/ega_image_decoder.cpp)

## Samples

None recorded yet.

## Original software

RGB Classic Games has Apogee's shareware versions: [Cosmo's Cosmic Adventure](https://www.classicdosgames.com/game/Cosmo's_Cosmic_Adventure.html), [Major Stryker](https://www.classicdosgames.com/game/Major_Stryker.html) (now freeware) and [Duke Nukem II](https://www.classicdosgames.com/game/Duke_Nukem_II.html).

## Related formats

- [Duke Nukem II graphics](../d/duke-nukem-ii-graphics.md): full screens, palettes and the list of the figures
- [ProGraphx Toolbox tiles](../p/prographx-toolbox-tiles.md): the format of earlier games by Apogee, with three header bytes and the opposite sense of the mask

## Technical specification

The squares follow each other without gaps. Each square is stored row by row, from the top. For a row of 8 pixels there is one byte for each plane:

| Kind | Bytes for 8 pixels |
|---|---|
| without mask | blue, green, red, intensity |
| with mask | mask, blue, green, red, intensity |

The left pixel is the high bit. The four colour bits choose one of 16 EGA colours. A set mask bit means a clear pixel. In Cosmo's `FONTS.MNI` it is the other way round.

| Square | Without mask | With mask |
|---|---|---|
| 8x8 | 32 bytes | 40 bytes |
| 16x16 | 128 bytes | 160 bytes |

**Cosmo's `ACTORS.MNI`** is 191,910 bytes and was written in pieces of 65,535 bytes. A piece holds 1,638 squares and 15 left-over bytes. So 15 must be added to a place for each piece that comes before it.

**Order.** Map squares and backdrops are meant to be laid out 40 in a row, the status bar 38. For the figures, a separate file (`ACTRINFO.MNI` in Cosmo) gives the size of each picture and where it starts.

There is no palette. Cosmo and Major Stryker use the normal EGA colours. Duke Nukem II changes them.

## Open questions and notes

None recorded yet.

## Sources

RGB Classic Games: [Cosmo's Cosmic Adventure](https://www.classicdosgames.com/game/Cosmo's_Cosmic_Adventure.html) (year), [Major Stryker](https://www.classicdosgames.com/game/Major_Stryker.html) and [Duke Nukem II](https://www.classicdosgames.com/game/Duke_Nukem_II.html)
- [Cosmodoc: Tile Image Format](https://cosmodoc.org/topics/tile-image-format/)
- [ModdingWiki: Cosmo Tileset Format](https://moddingwiki.shikadi.net/wiki/Cosmo_Tileset_Format)
- [ModdingWiki: Major Stryker Tileset Format](https://moddingwiki.shikadi.net/wiki/Major_Stryker_Tileset_Format)
- [libgamegraphics: `tls-cosmo.cpp`](https://github.com/Malvineous/libgamegraphics/blob/8f9e0ef96e9a1731798db5651bc8daf76bd33f0c/src/tls-cosmo.cpp)
- [RigelEngine: `ega_image_decoder.cpp`](https://github.com/lethal-guitar/RigelEngine/blob/30afeff8f0b105eac77ee0a2fbd54b06e1a49b60/src/assets/ega_image_decoder.cpp)
