---
id: mecc-imag
name: "MECC Imag picture sets"
also_known_as: ["Imag"]
kinds: ["game graphics, sprite or bitmap font", "raster"]
extensions: ["rsrc"]
mime_types: []
platforms: ["Classic Mac OS"]
developers: ["MECC"]
first_released: "1990"
date_basis: "year of the Macintosh version of Number Munchers, the earliest dated game with the format"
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

# MECC Imag picture sets

Picture sets of the Macintosh versions of learning games by MECC, among them The Oregon Trail, Number Munchers and Odell Down Under. A resource of the type `Imag` holds several pictures, each a bitmap record of the drawing library QuickDraw with packed pixels. Over the years the makers used five different packings.

## How to recognise it

The type of the resource is `Imag`. It starts with the 16-bit number of pictures, then the 32-bit size of the first one, which counts from its own start. There is no signature.

## Versions and variants

| Packing | Used by |
|---|---|
| black and white | all the games below except BodyScope and The Amazon Trail |
| colour, runs of bytes | Number, Word, Super and Fraction Munchers |
| colour, commands on strips | The Oregon Trail, SnapDragon, BodyScope, The Secret Island of Dr. Quandary, Odell Down Under, The Amazon Trail |
| colour, blocks of 8 × 8, version 1 | SnapDragon, BodyScope, The Secret Island of Dr. Quandary, The Amazon Trail |
| colour, blocks of 8 × 8, version 2 | Odell Down Under, The Amazon Trail |

Nothing in the data tells the packing of the Munchers games from the others. The decoder has to be told.

## What opens it

| Program | What it does |
|---|---|
| resource_dasm | tools for Macintosh resources (C++); `render_sprite` with `--Imag` or, for the Munchers games, `--Imag-fm` saves all pictures of a set |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [resource_dasm, `MECC-Imag.cc`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/SpriteDecoders/MECC-Imag.cc): all packings, with long comments

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [DinoPark Tycoon pictures (BMap, XMap, XBig)](../d/dinopark-tycoon-bmap-xmap-xbig.md): a game that MECC published but another company made
- [Blobbo pictures (BTMP and PMP8)](../b/blobbo-btmp-pmp8.md), [Swamp Gas PPic pictures](../s/swampgas-ppic.md): other games that store QuickDraw records
- [PICT](../p/pict.md): the usual Macintosh picture

## Technical specification

Numbers have the high byte first, except where noted. "Index" means a number in the colour table. Commands are given in bits, with capital letters for values, or in hexadecimal.

**Set.** A 16-bit number of pictures, then the pictures one after the other:

| Size | Meaning |
|---|---|
| 4 | size of this picture, from the start of this field. The one of the last picture can be wrong |
| 4 | unused |
| | QuickDraw record: `PixMap` if the highest bit of the bytes per row is set, otherwise `BitMap` |
| | colour table, only if the address of the table in the `PixMap` isn't FFFFFFFF |
| | packed pixels |

The colour table is that of the resource type `clut`: 6 bytes to skip, 16 bits with the number of colours − 1, then 8 bytes per colour (number, red, green, blue).

**Black and white, and the Munchers colour packing.** The same commands:

| Command | Meaning |
|---|---|
| 00 to 7F | copy the next n bytes |
| 80 to BF | write the next two bytes C0 − n times |
| C0 to FF | write the next byte 100 − n times |

The bytes run down the first column of bytes, then down the second, and so on. In black and white a byte holds 8 pixels, in colour one.

**Colour, commands on strips.** A 16-bit number of bytes per strip, a 16-bit number of strips, both with the low byte first, and an unused byte. If the first number is 0, it is a block packing (below). The strips together make the picture, row by row, one byte per pixel, with the width rounded up to an even number. Each strip has one command. Many of them use a table of colour numbers, which has to be set first:

| Command | Meaning |
|---|---|
| `00BBBLLL` | a 16-bit number of fields (low byte first), then fields of B bits. Each is the difference between the table index of this pixel and that of the pixel before. The first counts from 0 |
| `01BBBLLL` | the same, but each field is a table index itself |
| `10BBBLLL` | one table index of B bits for every pixel, with no number in front |
| `11000…` | the pixels as they are |
| `11001…` | the whole strip in the colour of the next byte |
| `11010…` | copy the strip whose number is in the next byte. The first is 0 |
| `11011…` | the same with a number of 16 bits, low byte first |
| `11100…` | copy the strip before |
| `11101LLL` | the pixels, packed with runs |
| `11110000` | a new table: a byte with its size, then the entries. Makes no strip |
| `11110001` | take the table that was set as many strips ago as the next byte says. Makes no strip |
| `11110010` | the same, but the next byte gives the number of entries to keep and the one after it the distance |

L tells how the fields or pixels are packed. With 0 they aren't. With 1 to 6 there are runs: a control byte n below 80 means that the next L bytes are written n + 1 times, and from 80 on the next n − 7F bytes are copied. With 7 the length of the repeated piece isn't fixed: it stands in a byte after each control byte below 80. Fields are taken from the lowest bit of each byte up.

An index that is too big for one field is spread over several. The highest value that fits in a field means "add this and read on". With differences, which have a sign, both the highest and the lowest value do that, and an index that leaves the table at one end comes in again at the other.

**Colour, blocks.** After the 0 come a 16-bit version number (high byte first), a 16-bit number of blocks (low byte first) and an unused byte. Then a table of colour numbers: 8 bytes in version 1. In version 2 a byte with the size, a further byte only if the size is below 6, then the entries. The blocks are 8 × 8 pixels and run down the first column of blocks, then the second.

| Lowest 3 bits | Version 1 | Version 2 |
|---|---|---|
| 0 | 64 pixels in the zigzag order known from JPEG | 64 pixels row by row |
| 1 | copy the block whose number is in the next 16 bits, low byte first, counted down the columns | do the command at an earlier place again. The distance from the first command has 21 bits: the upper 5 bits of the command, then 16 bits, low byte first |
| 2 | one colour. Bits 3 to 6 are its place in the table + 1, or 0 if the colour follows. With the highest bit set, a byte with the number of blocks − 1 comes last | the same |
| 3 | table indexes with 1 to 4 bits, zigzag order | the same with 4, 5 and 6 too, row by row |
| 4 | 64 pixels in runs, zigzag order. Bits 3 and 4 + 1 are the L of the strips | not used this way |
| 7 | not used this way | 64 pixels in runs, row by row |

With command 3, bits 3 and 4 + 1 are the number of bits per index. Each block gets a table of its own: flags in the command and in the bytes after it say which entries of the picture's table go into it, and more colours can follow.

## Open questions and notes

- This page doesn't list the flags of block command 3. The decoder's comments give every bit.
- In the strips the decoder shows colour number FF as black, even if the colour table has fewer entries. According to a comment that may be wrong.
- The type `Imag` and its packings were worked out from the games. No description from MECC was found.

## Sources

- Date: [Wikipedia, Number Munchers](https://en.wikipedia.org/wiki/Number_Munchers): Macintosh 1990. [The Oregon Trail](https://en.wikipedia.org/wiki/The_Oregon_Trail_(1985_video_game)): Macintosh 1991
- [resource_dasm, `render_sprite.cc`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/render_sprite.cc): the two options
- [resource_dasm, `README.md`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/README.md): list of games
- [resource_dasm, `MECC-Imag.cc`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/SpriteDecoders/MECC-Imag.cc)
