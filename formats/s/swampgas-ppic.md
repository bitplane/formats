---
id: swampgas-ppic
name: "Swamp Gas PPic pictures"
also_known_as: ["PPic"]
kinds: ["game graphics, sprite or bitmap font", "raster"]
extensions: ["rsrc"]
mime_types: []
platforms: ["Classic Mac OS"]
developers: ["Inline Design"]
first_released: "1990"
date_basis: "release of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "documentation"]
---

# Swamp Gas PPic pictures

Sets of pictures in the Macintosh geography game Swamp Gas Visits the United States of America. Each picture is a bitmap record of the drawing library QuickDraw with packed pixels. Colour pictures have 16 colours and are packed in blocks of 4 × 4 pixels.

## How to recognise it

A resource of the type `PPic`. It starts with the 16-bit number of pictures, then the 32-bit size of the first one, which counts from its own start. There is no signature.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| resource_dasm | tools for Macintosh resources (C++); `render_sprite` with `--PPic` saves the pictures. Some need a colour table from the game |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [resource_dasm, `SwampGas-PPic.cc`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/SpriteDecoders/SwampGas-PPic.cc): the decoder, with comments on the commands

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [MECC Imag picture sets](../m/mecc-imag.md): a set with the same outline and other packings
- [Blobbo pictures (BTMP and PMP8)](../b/blobbo-btmp-pmp8.md), [DinoPark Tycoon pictures (BMap, XMap, XBig)](../d/dinopark-tycoon-bmap-xmap-xbig.md): other games that store QuickDraw records
- [PICT](../p/pict.md): the usual Macintosh picture

## Technical specification

Numbers have the high byte first. Commands are in hexadecimal, and a capital letter stands for one digit.

**Set.** A 16-bit number of pictures, then for each one a 32-bit size, counted from its own start, a QuickDraw record and the packed pixels. The record is a `PixMap` if the highest bit of the bytes per row is set, otherwise a `BitMap`. In a `PixMap` the address of the colour table is FFFFFFFF if the table is stored elsewhere. If it is 0, the table follows the record.

**Colour.** 4 bits per pixel. The commands write blocks of 4 × 4 pixels, from left to right, then the next row of blocks:

| Command | Blocks |
|---|---|
| `0X XY` | XX + 1 blocks of the colour Y |
| `1X` | X + 1 blocks of the colour that was used last |
| `2X`, `3X` | the block before again, X + 1 or X + 17 times |
| `4X YZ` | X + 1 blocks with the colours Y and Z, 16 bits for each block |
| `5X` | the same with the two colours used last |
| `6X ABCD` | X + 1 blocks with four colours, 32 bits for each block |
| `7X` | the same with the four colours used last |
| `8X`, `9X` | not used |
| `AX`, `BX` | X + 1 or X + 17 blocks as they are, 8 bytes each |

In blocks with two or four colours each pixel has 1 or 2 bits, row by row from the highest bit down, and 0 is the first colour.

If the height isn't a multiple of 4, the last row of blocks moves up and covers part of the row above.

**Black and white.**

| Command | Bytes |
|---|---|
| `00 XYYY` | the next X + 1 bytes, YYY times |
| 01 to 7F | copy the next n bytes |
| 80 to FF | write the next byte 100 − n times |

The bytes run down the first column of bytes, then the second, and so on.

## Open questions and notes

- The decoder refuses the commands `8X` and `9X`. A comment in it says that they do nothing.

## Sources

- Date: [Wikipedia, Swamp Gas Visits the United States of America](https://en.wikipedia.org/wiki/Swamp_Gas_Visits_the_United_States_of_America)
- [resource_dasm, `README.md`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/README.md): resource type and colour tables
- [resource_dasm, `SwampGas-PPic.cc`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/SpriteDecoders/SwampGas-PPic.cc)
