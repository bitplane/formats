---
id: wing-commander-shape
name: "Wing Commander shape"
also_known_as: ["RLE shape", "VGA file", "SHP", "PAK"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["vga", "v00", "shp", "pak"]
mime_types: []
platforms: ["DOS"]
developers: ["Origin Systems"]
first_released: "<=1990"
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

# Wing Commander shape

Pictures of the space combat games Wing Commander I to III, Privateer and Armada: ships, cockpits, faces and scenes. Each picture has a hot spot and is stored as pieces of rows, in the same way as the shapes of Ultima VII. The files around the pictures differ from game to game.

## How to recognise it

There is no signature. The first 32-bit number is the length of the file. After it comes a table whose entries are a 3-byte place and a marker byte; the marker tells the game.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| Wing Commander I (`.vga`, `.v00` and on) | marker byte 0x02 | [WC1G.TXT](https://mail.fabiensanglard.net/reverse_engineering_strike_commander/docs/wc1g.txt) |
| Wing Commander II, Wing Commander Academy | marker bytes 0xC1 and 0xE0 | [WC1G.TXT](https://mail.fabiensanglard.net/reverse_engineering_strike_commander/docs/wc1g.txt) |
| Armada `.vga` | marker byte 0x01; the authors of WC1G.TXT couldn't get pictures out of it | [WC1G.TXT](https://mail.fabiensanglard.net/reverse_engineering_strike_commander/docs/wc1g.txt) |
| Privateer `.pak` | markers as in Wing Commander II | [WC1G.TXT](https://mail.fabiensanglard.net/reverse_engineering_strike_commander/docs/wc1g.txt) |
| Privateer and Armada `.shp` | only one table, no markers | [WC1G.TXT](https://mail.fabiensanglard.net/reverse_engineering_strike_commander/docs/wc1g.txt) |
| Privateer `.iff` | blocks inside the forms `GRID`, `GUNS`, `VSHP` and `SHAP` | [WC1G.TXT](https://mail.fabiensanglard.net/reverse_engineering_strike_commander/docs/wc1g.txt) |

## What opens it

| Program | What it does |
|---|---|
| wcmodtoolsources | tools for changing Wing Commander I, with a viewer that also saves pictures (Java) |
| wc3remake | an unfinished rebuild of Wing Commander III (C++); draws the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [WC1G.TXT, revision 2, 21 July 1999](https://mail.fabiensanglard.net/reverse_engineering_strike_commander/docs/wc1g.txt): the containers and the picture layout, by two fans of the games
- [wc3remake, `RLEShape.cpp`](https://github.com/DMJC/wc3remake/blob/3d34e8848d7a40f0986e05b61b65727915ed7c5a/src/realspace/RLEShape.cpp) and [`RSImageSet.cpp`](https://github.com/DMJC/wc3remake/blob/3d34e8848d7a40f0986e05b61b65727915ed7c5a/src/realspace/RSImageSet.cpp): a reader for the pictures of Wing Commander III
- [wcmodtoolsources](https://github.com/delMar43/wcmodtoolsources/tree/9a138c420b2c9ea4649e68d7bf2bd22d02fabbe0): source of the Wing Commander I tools
- [haskovec/privateer, `03-data-formats.md`](https://github.com/haskovec/privateer/blob/52fe56deb07003e24b6cb0fffe9f207d981face8/docs/03-data-formats.md): notes on Privateer's files. The repository has instructions for AI helpers and most commits are marked as written with one, so treat it as a weak source

## Samples

None recorded yet.

## Original software

- [Wing Commander with The Secret Missions](https://archive.org/details/001224-WingCommander), Origin Systems, 1990, DOS, disk images
- [Wing Commander: Armada](https://archive.org/details/msdos_Wing_Commander_Armada_1994), 1994, DOS

## Related formats

- [Ultima VII shape](../u/ultima-7-shape.md): the same picture layout with another table

## Technical specification

Numbers are little-endian, except the lengths inside Privateer's `.iff` files.

**File.** A 32-bit length of the file, then the first table. Each entry has a 3-byte place and a marker byte. The table ends where the first place points to. Each place leads to a block.

What the marker means isn't certain. WC1G.TXT guesses, and the Privateer notes say, that 0xC1 leads to a further table and 0xE0 straight to data. The notes add that 0 marks the end or a filler.

**Block.** A 32-bit length of the block, then an entry for each picture: a 3-byte place counted from the start of the block, and a byte that is usually 0 (0xC1 in Privateer). The number of pictures is (first place − 4) / 4. A `.shp` file is one such block. In fonts the number of a picture is the number of its character.

**Picture.**

| Offset | Size | Meaning |
|---:|---:|---|
| 0 | 2 | pixels right of the hot spot |
| 2 | 2 | pixels left of the hot spot |
| 4 | 2 | pixels above the hot spot |
| 6 | 2 | pixels below the hot spot |

Then come pieces of rows. Each has a 16-bit key and two signed 16-bit numbers, *x* and *y* of its first pixel, counted from the hot spot. The key is twice the number of pixels, plus 1 if the piece is packed; a key of 0 ends the picture.

- not packed: the pixels follow, one byte each
- packed: blocks follow until the number of pixels is reached. The first byte of a block is again twice a number of pixels, plus 1 for a repeat. A repeat has one pixel behind it, any other block has all of its pixels

Pixels that no piece covers are clear.

In Wing Commander III many pictures lack the 0 at the end, and the reader stops at the end of the data. wc3remake also accepts pictures that start with the letters `LZ`: the rest is then packed with LZW. That packing isn't described here.

**Colours.** Pixels are numbers into a 256-colour palette in another file. In Privateer a palette file has 4 bytes and then 256 × 3 bytes (red, green, blue) from 0 to 63; `OPTPALS.PAK` holds 42 of them.

## Open questions and notes

- The first four numbers don't count the hot spot's own column and row: the width is left + right + 1 and the height above + below + 1. wc3remake and Exult (for Ultima VII) both do it so.
- WC1G.TXT calls the byte order "big-endian", but its examples are little-endian.

## Sources

- [Wikipedia, "Wing Commander (video game)"](https://en.wikipedia.org/wiki/Wing_Commander_%28video_game%29): maker and release date
- [WC1G.TXT, revision 2, 21 July 1999](https://mail.fabiensanglard.net/reverse_engineering_strike_commander/docs/wc1g.txt)
- [wc3remake, `RLEShape.cpp`](https://github.com/DMJC/wc3remake/blob/3d34e8848d7a40f0986e05b61b65727915ed7c5a/src/realspace/RLEShape.cpp)
- [`RSImageSet.cpp`](https://github.com/DMJC/wc3remake/blob/3d34e8848d7a40f0986e05b61b65727915ed7c5a/src/realspace/RSImageSet.cpp)
- [wcmodtoolsources](https://github.com/delMar43/wcmodtoolsources/tree/9a138c420b2c9ea4649e68d7bf2bd22d02fabbe0)
- [haskovec/privateer, `03-data-formats.md`](https://github.com/haskovec/privateer/blob/52fe56deb07003e24b6cb0fffe9f207d981face8/docs/03-data-formats.md)
