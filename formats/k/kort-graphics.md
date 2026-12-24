---
id: kort-graphics
name: "King Arthur's K.O.R.T. graphics"
also_known_as: ["KORT BMP", "KORT Image", "KORT Font"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["000", "001", "002", "003", "004", "005", "006", "007", "008", "009", "010", "011", "012", "013", "014", "015", "016", "017", "bmp", "fnt"]
mime_types: []
platforms: ["DOS"]
developers: ["MVP Software"]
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

# King Arthur's K.O.R.T. graphics

The graphics of King Arthur's K.O.R.T., a strategy game for DOS by MVP Software. There are full screens with numbers from `.000` to `.017`, moving figures in files called `.bmp`, and a font. The `.bmp` files have nothing to do with [Windows BMP](../b/bmp.md).

## How to recognise it

- `.bmp`: the third and fourth byte are 16 00 (hex). A Windows BMP starts with `BM`.
- Full screens: an even number of bytes, and every second byte added up gives 76,800.

## Versions and variants

| Files | Content |
|---|---|
| `.000` to `.017` | one picture of 320 × 240 with 256 colours, packed |
| `.bmp` | a row of pictures with 256 colours, not packed |
| `.fnt` | 96 letters with one bit per pixel |

## What opens it

| Program | What it does |
|---|---|
| [Engie File Converter](https://github.com/Nyerguds/EngieFileConverter) | reads and writes the screens and the `.bmp` files |

The ModdingWiki names two more tools: a KORT Sprite Converter for the `.bmp` files and the Westwood Font Editor for the font.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ModdingWiki: [KORT Image Format](https://moddingwiki.shikadi.net/wiki/KORT_Image_Format), [KORT BMP Format](https://moddingwiki.shikadi.net/wiki/KORT_BMP_Format) and [KORT Font](https://moddingwiki.shikadi.net/wiki/KORT_Font). The first goes back to a text by David Eriksson that came with his editor for saved games
- Source: Engie File Converter's [`FileImgKort.cs`](https://github.com/Nyerguds/EngieFileConverter/blob/215f3779028c653f50221e5cd0da04ecee76d054/EngieFileConverter/Domain/FileTypes/MVP/FileImgKort.cs) and [`FileFramesKortBmp.cs`](https://github.com/Nyerguds/EngieFileConverter/blob/215f3779028c653f50221e5cd0da04ecee76d054/EngieFileConverter/Domain/FileTypes/MVP/FileFramesKortBmp.cs)

## Samples

None recorded yet.

## Original software

King Arthur's K.O.R.T. by MVP Software. The ModdingWiki says that the makers confirmed that it became freeware.

## Related formats

- [BMP](../b/bmp.md): the Windows format with the same ending

## Technical specification

Numbers are little-endian. Pictures are stored from the bottom row up, one byte per pixel. No file of the game has the palette; the wiki advises to take it from a picture of the running game.

**Full screen.** The file consists of pairs of bytes: a colour, and how often to repeat it (never 0).

**`.bmp`**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of pictures |
| 2 | 2 | always 22 |

Then for each picture:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | its number, from 0 |
| 2 | 2 | width |
| 4 | 2 | height |
| 6 | 2 | bytes per row; the same as the width |
| 8 | 4 | size of the pixels |
| 12 | | pixels. Colour 0 is clear |

**`.fnt`**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | *s*, the most bytes that a row of a letter can have |
| 1 | 1 | *h*, the height |
| 2 | 96 | width of each letter in pixels, from the space (code 32) on |
| 98 | 96 | how far each letter is moved up from the lowest place. *h* is the usual value |
| 194 | 96 × *s* × *h* | the letters, each with *s* × *h* bytes |

A row of a letter takes only as many bytes as its own width needs, and the rows are packed together at the start of the letter's space. The top bit is the leftmost pixel.

## Open questions and notes

None recorded yet.

## Sources

- [ModdingWiki: King Arthur's K.O.R.T.](https://moddingwiki.shikadi.net/wiki/King_Arthur's_K.O.R.T.) (year, maker, names of the files)
- [KORT Image Format](https://moddingwiki.shikadi.net/wiki/KORT_Image_Format)
- [KORT BMP Format](https://moddingwiki.shikadi.net/wiki/KORT_BMP_Format)
- [KORT Font](https://moddingwiki.shikadi.net/wiki/KORT_Font)
- [`FileImgKort.cs`](https://github.com/Nyerguds/EngieFileConverter/blob/215f3779028c653f50221e5cd0da04ecee76d054/EngieFileConverter/Domain/FileTypes/MVP/FileImgKort.cs)
- [`FileFramesKortBmp.cs`](https://github.com/Nyerguds/EngieFileConverter/blob/215f3779028c653f50221e5cd0da04ecee76d054/EngieFileConverter/Domain/FileTypes/MVP/FileFramesKortBmp.cs)
