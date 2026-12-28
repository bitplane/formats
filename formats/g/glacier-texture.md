---
id: glacier-texture
name: "Glacier engine texture (Hitman: Codename 47)"
also_known_as: ["1TXD", "3TXD", "ABGR", "NLAP", "TEX", "LAP", "PALN", "DXT1", "DXT3", "RGBA"]
kinds: ["texture"]
extensions: ["tex", "1txd", "3txd", "abgr", "nlap"]
mime_types: []
platforms: ["Windows"]
developers: ["IO Interactive"]
first_released: "<=2000"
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

# Glacier engine texture (Hitman: Codename 47)

The textures of the Glacier engine by IO Interactive for Hitman: Codename 47 and later games. One texture is a small record with a name, a size, an ID and a chain of mipmaps. Many of them are joined in one archive.

## How to recognise it

The kind of a texture is a tag of four letters. As a number with the low byte first it reads backwards in the file: `1TXD` is DXT1, `3TXD` is DXT3, `NLAP` is PALN, a picture with a palette, and `ABGR` is RGBA.

In Hitman: Codename 47 the tag is the first thing in the record, and the archive around the records starts with `LAP` and a zero. In the later `.TEX` archives the length comes before the tag, and the tag is there twice.

## Versions and variants

| Tag | Pixels |
|---|---|
| `1TXD` | DXT1 |
| `3TXD` | DXT3 |
| `ABGR` | 4 bytes for a pixel |
| `NLAP` | 1 byte for a pixel, with a palette |
| `OLAP` | like `NLAP`, with a separate opacity byte for each pixel. Only in the later archives |
| `8V8U`, `  8I` | named in the template for 010 Editor as tags of the later archives, not explained there |

| Form | Used in |
|---|---|
| records in a `LAP` archive | Hitman: Codename 47 |
| records in a `.TEX` archive with two tables | later games such as Freedom Fighters and Hitman: Blood Money |

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DXT_TXD_1TXD_1TXD.java) | shows the four kinds of Hitman: Codename 47 and writes them |
| [010 Editor template by Dodylectable](https://github.com/Dodylectable/Research/blob/c4803467c17bcf23fe8f49230e564ce86487158a/010%20Editor/IO%20Interactive%20Glacier1%20(PC)/TEX.bt) | shows the fields of the later `.TEX` archives in the program 010 Editor. It doesn't show the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`1TXD`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DXT_TXD_1TXD_1TXD.java), [`3TXD`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DXT_TXD_3TXD_3TXD.java), [`ABGR`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DXT_TXD_ABGR_ABGR.java), [`NLAP`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DXT_TXD_NLAP_NLAP.java) and [the archive](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_DXT_TXD.java): the form of Hitman: Codename 47
- [`TEX.bt`](https://github.com/Dodylectable/Research/blob/c4803467c17bcf23fe8f49230e564ce86487158a/010%20Editor/IO%20Interactive%20Glacier1%20(PC)/TEX.bt): the later archives, by reverse engineering
- [ReFreedomFighters, `tex-format.md`](https://github.com/kaustubhxd/ReFreedomFighters/blob/86e9deabf547c26302078d37f028784c6af77a4c/formats/tex-format.md): the later archive in Freedom Fighters. Most of the commits of this project carry the mark of an AI tool, so it is weak evidence

## Samples

None recorded yet.

## Original software

- [Hitman: Codename 47, USA](https://archive.org/details/HitmanCodename47USAEnFrDeEsIt): 19 November 2000, disc image (347,736,144 bytes)
- [Hitman: Codename 47](https://archive.org/details/hitmancn47cd): 2001, `Hitman.bin` (346,560,144 bytes)
- [Hitman: Codename 47 on Steam](https://store.steampowered.com/app/6900/): sold for Windows
- [Freedom Fighters on Steam](https://store.steampowered.com/app/1347780/): sold for Windows

The files are not visible in the file lists.

## Related formats

[DirectDraw Surface](../d/directdraw-surface.md) holds the same DXT data with another header.

## Technical specification

All numbers have the low byte first.

**Hitman: Codename 47.** The archive starts with 16 bytes: `LAP` and a zero, 4 bytes with an unknown meaning, the length of the archive, and the number of records. The records follow without gaps.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | tag |
| 4 | 4 | length of the record, these fields included |
| 8 | 4 | ID |
| 12 | 2 | height |
| 14 | 2 | width |
| 16 | 4 | number of mipmaps |
| 20 | 4 | 28, or 20 for `NLAP`. The meaning isn't known |
| 24 | 4 | not known |
| 28 | | name, ended by a zero |
| | | for each mipmap: length of the pixels (4 bytes), then the pixels |

The biggest picture comes first. `NLAP` has a palette after the last mipmap: the number of colours (4 bytes), then red, green, blue and alpha for each colour, one byte each.

When Game Extractor writes DXT mipmaps that are smaller than 4 × 4 pixels, it stores a whole block of 4 × 4 pixels.

**The later `.TEX` archive.** This part comes from the other two documents, not from Game Extractor. The header has 16 bytes: the offset of a first table, the offset of a second table, and two numbers whose meaning isn't sure (3 and 4 in Freedom Fighters). Each table has 8,192 bytes, and together they end the file. The first table has 2,048 offsets of records, with the ID as the index and 0 for an unused ID. The second has 2,048 offsets of lists for animated textures.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | length of the record |
| 4 | 4 | tag |
| 8 | 4 | tag again |
| 12 | 4 | ID |
| 16 | 2 | height |
| 18 | 2 | width |
| 20 | 4 | number of mipmaps |
| 24 | 4 | flags. 0x80 marks an animated texture |
| 28 | 4 | kind of surface |
| 32 | 4 | not known |
| 36 | | name, ended by a zero, then the mipmaps as above |

After the palette, `OLAP` has one opacity byte for each pixel of the biggest picture. A list for an animated texture is a number of IDs with 4 bytes, then the IDs.

## Open questions and notes

- The readers don't agree about the bytes of a pixel in `ABGR`. Game Extractor takes blue, green, red, alpha. ReFreedomFighters says red, green, blue, alpha.
- The template for 010 Editor has the width before the height. Game Extractor and ReFreedomFighters have the height first.
- `OLAP` was read from the code of Freedom Fighters. ReFreedomFighters found no file that has it.
- The template says that the first unknown number in the header is 0 in Hitman: Blood Money, and that records there are padded with zeros.

## Sources

- Date: [Wikipedia, Hitman: Codename 47](https://en.wikipedia.org/wiki/Hitman:_Codename_47): the game came out in November 2000. The format is at least as old
- [`1TXD`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DXT_TXD_1TXD_1TXD.java)
- [`3TXD`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DXT_TXD_3TXD_3TXD.java)
- [`ABGR`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DXT_TXD_ABGR_ABGR.java)
- [`NLAP`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DXT_TXD_NLAP_NLAP.java)
- [the archive](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_DXT_TXD.java)
- [`TEX.bt`](https://github.com/Dodylectable/Research/blob/c4803467c17bcf23fe8f49230e564ce86487158a/010%20Editor/IO%20Interactive%20Glacier1%20(PC)/TEX.bt)
- [ReFreedomFighters, `tex-format.md`](https://github.com/kaustubhxd/ReFreedomFighters/blob/86e9deabf547c26302078d37f028784c6af77a4c/formats/tex-format.md)
