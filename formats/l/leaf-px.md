---
id: leaf-px
name: "Leaf PX picture"
also_known_as: ["PX"]
kinds: ["raster"]
extensions: ["px"]
mime_types: []
platforms: ["Windows"]
developers: ["Leaf (Aquaplus)"]
first_released: "<=2009"
date_basis: "sourced limit: the date of the oldest program that has it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation", "original software"]
---

# Leaf PX picture

A file with one or many pictures from Windows games of Leaf, a label of the Japanese company Aquaplus. The name covers several layouts: one plain picture, a list of pictures, pictures built from tiles, and pictures stored as runs of pixels. The author of one reader remarks that it changes a lot from game to game.

## How to recognise it

Many files have the text `Leaf` at offset 20, continued as `AQUAPLUS` or `AquaPlus`. The others have no text. In all of them the u16 at offset 16 gives the layout.

## Versions and variants

| u16 at offset 16 | Layout |
|---|---|
| 1, 4, 7 | one block of pixels |
| 0C hex | a picture, or several of the same size, made of tiles |
| 40 or 44 hex | several pictures, made of blocks |
| 90 hex | a list of plain pictures, with the text `Leaf` |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows all four layouts, with a choice between the pictures in a file |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | takes the pictures out |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `Leaf/ImagePX.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Leaf/ImagePX.cs) and [`ArcPX.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Leaf/ArcPX.cs)
- [arc_unpacker, `px_image_archive_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/leaf/single_letter_group/px_image_archive_decoder.cc)
- [asmodean, exlfa](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/exlfa.html) (archived): a tool with source, from December 2009, that unpacks the archives and writes the layouts 0C and 90 as BMP files

## Samples

None recorded yet.

## Original software

Not found for certain. These are games for Windows by the same maker, but whether they have this format isn't known:

- [To Heart PSE](https://archive.org/details/v30616_ToHeart_PSE) (Aquaplus, 2003, Windows): the PC version of the PlayStation game
- [Tenerezza](https://archive.org/details/TenerezzaPC) (Aquaplus, 2003, Windows)
- [Utawarerumono: Prelude to the Fallen](https://archive.org/details/utawarerumono-prelude-to-the-fallen) (Aquaplus, 2021, Windows)

The maker's site aquaplus.jp was looked at, and the web archive's list of leaf.aquaplus.co.jp; neither showed an old game or a trial version. None of them was opened for this page.

## Related formats

- [Leaf LGF picture](../l/leaf-lgf.md): a simpler picture of the same maker

## Technical specification

All numbers have the low byte first.

**Block.** The layouts 1, 4 and 7 are one block, and the layouts 40 and 44 hold several. A block has a header of 32 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | width |
| 4 | 4 | height |
| 8 | 4 | left edge |
| 12 | 4 | top edge |
| 16 | 2 | kind |
| 18 | 2 | bits |
| 20 | 4 | width of the whole picture, in the layouts 1, 4 and 7 |
| 24 | 4 | its height |
| 28 | 4 | not known |

| Kind | What follows |
|---|---|
| 0 | palette for the other blocks: blue, green, red, unused. The number of colours stands in the place of the width |
| 1 | plain pixels, 8 or 32 bits each |
| 4 | runs of pixels, see below |
| 7 | palette with blue, green, red, alpha, then plain pixels of 8 bits |

**Runs (kind 4).** The pixels are placed on a surface 1,024 pixels wide.

With 8, 32 or 48 as the bits, each run is

| Size | Meaning |
|---|---|
| 4 | how far to go before the run, in units of 4 for each pixel; -1 ends the picture; any other number above FFFFFF hex is passed over |
| 4 | not known |
| 4 | number of pixels |
| 1, 4 or 6 each | the pixels: the number of a colour; four bytes; or four bytes and two more that aren't used |

With 9 as the bits, each run starts with a u32:

| Bits | Meaning |
|---|---|
| 0-8 | rows to go down |
| 9-18 | number of pixels |
| 19-20 | when set, alpha values are switched on or off for this run and the following ones |
| 21-31 | pixels to go right |

The value -1 ends the picture. While alpha is on, each pixel is an alpha byte (0 to 128) and the number of a colour; otherwise it is only the number.

**Tiles (0C hex).**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of pictures |
| 2 | 2 | when it isn't 0, each picture has one more number in front of its tile numbers (asmodean; GARbro doesn't know this) |
| 4 | 4 | size of a tile, without its edge |
| 16 | 2 | 0C hex |
| 18 | 2 | bits for each pixel: 32 |
| 20 | 2 | width |
| 22 | 2 | height |
| 28 | 2 | tiles across; asmodean trusts only the first of the two bytes |
| 30 | 2 | tiles down; the same |
| 32 | 2 each | for each picture and each place the number of the tile plus 1; 0 = empty |

The tiles follow. Each has one byte for its width and one for its height, both with the edge, and then rows of four bytes for each pixel. The edge is the last two pixels of each row and the last two rows; it isn't shown. Every tile takes the same room in the file: 2 bytes and (size + 2) x (size + 2) x 4 bytes.

**List (90 hex).** The number of pictures is the u32 at offset 4, and the first picture starts at 32. Each has a header of 32 bytes, with the width and height as u32, 0A hex as the u16 at 16 and the bits for each pixel at 18, and then plain pixels.

**Several pictures (40 and 44 hex).** The number of pictures is at offset 0, the width at 20 and the height at 24. From 32 on there is a u32 for each picture, with its place counted from the end of this table. Each place holds blocks.

**Alpha.** In blocks the values go only to 128. GARbro and arc_unpacker make 2 x alpha - 1 of them. They take 0 as solid, but with 48 bits as empty. Where they do this on whole pixels they also add the top bit of red, which looks like a slip. In the layouts 0C and 90 GARbro takes the values as they are.

## Open questions and notes

- arc_unpacker takes every file with the bit 80 hex in the u16 at offset 16 as a list, with a table of places from offset 32 on, which may again hold lists. It reads the number of pictures at offset 0. This differs from GARbro and asmodean for layout 90.
- The layouts are known from the files of a few games. There may be more.

## Sources

- [GARbro, `Leaf/ImagePX.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Leaf/ImagePX.cs)
- [`ArcPX.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Leaf/ArcPX.cs)
- [arc_unpacker, `px_image_archive_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/leaf/single_letter_group/px_image_archive_decoder.cc)
- [asmodean, exlfa](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/exlfa.html)
