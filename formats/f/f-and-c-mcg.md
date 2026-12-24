---
id: f-and-c-mcg
name: "F&C MCG picture"
also_known_as: ["MCG"]
kinds: ["raster"]
extensions: ["mcg"]
mime_types: []
platforms: ["Windows"]
developers: ["F&C"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# F&C MCG picture

The colour picture of ADVWin32, the engine of the Japanese maker F&C. Three versions are known. The packed data are scrambled with a key of one byte.

## How to recognise it

The file starts with `MCG `, then the version as text: `1.00`, `1.01` or `2.00`. Another format with the ending `.mcg` belongs to the maker Mebius; see [Mebius MCG picture](../m/mebius-mcg.md).

## Versions and variants

| Version | Pixels |
|---|---|
| 1.00, 1.01 | packed as a whole with LZSS |
| 2.00 | three planes, each with a range coder, and a filter |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows all three versions and can search the key |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | unpacks version 2.00 with 24 bits; the key has to be given |
| [piaradish](https://github.com/blitzmikyu/piaradish) | rebuilds a game of the engine and reads version 1.01. Its README has rules for AI agents that work on it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageMCG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/FC01/ImageMCG.cs): all three versions
- [arc_unpacker, `mcg_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/fc01/mcg_image_decoder.cc): version 2.00
- [piaradish, notes on the formats](https://github.com/blitzmikyu/piaradish/blob/c4bab16cc56f4af96d87b154d763194cb5b37e98/docs/pia2-asset-formats.md): how the scrambling of version 1.01 was found

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [F&C MCA pictures](../f/f-and-c-mca.md): several pictures in one file
- [F&C ACD picture](../f/f-and-c-acd.md): the grey picture of the same maker

## Technical specification

All numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 8 | `MCG ` and the version |
| 0x10 | 4 | size of the header, at least 0x40 |
| 0x14 | 4 | x position |
| 0x18 | 4 | y position |
| 0x1C | 4 | width |
| 0x20 | 4 | height |
| 0x24 | 4 | bits per pixel: 8, 16 or 24 |
| 0x28 | 4 | unpacked size |
| 0x34 | 4 | number of colour masks |
| 0x38 | 4 | file size; 0 means that the data go to the end |

After the header comes a palette of 256 colours with four bytes each (blue, green, red, one more) for 8 bits. With 16 and 24 bits the colour masks stand there, four bytes each. A mask of 0x7E0 means 16-bit pixels with 5, 6 and 5 bits; otherwise they have 5 bits for each colour. The pixels follow.

**The key.** It is one byte, the same for all pictures of a game. GARbro finds the key of version 2.00 by trying all 256. With the key 0 nothing is scrambled, and the turning is left out too.

**Versions 1.00 and 1.01.** Each packed byte but the last one is turned left by one bit and combined with the key by exclusive or. After each byte the number of bytes that are left, with the last one, is added to the key; the first number added is the length less 1. Then the LZSS from [F&C ACD picture](../f/f-and-c-acd.md) gives the rows, top row first, each filled up to a multiple of four bytes.

**Version 2.00.** Three planes follow each other: green, blue, red. Each one has:

1. A table of 256 bytes with the frequency of each value. It is scrambled: every byte is turned left by one bit and combined with the key, which falls by the number of the entry.
2. The data of a range coder that uses this table. The next plane starts where its reading ended.

**Range coder.** All numbers have 32 bits and wrap around. *total* is the sum of the table and *scale* is 65536 / *total*, rounded down. *mask* is FF hex, made longer by one bit for each bit that (*total* less 1) / 256 needs. *low* starts as 0, *range* as FFFFFFFF hex, and *code* as the first four bytes, high byte first. For each byte of the plane:

1. *range* = (((*range* >> 8) × *scale*) >> 8), and *n* = (*code* less *low*) / *range*.
2. The value is the one in whose part of the table *n* lies: the parts follow each other from value 0 on, each as long as its frequency.
3. The start of this part × *range* is added to *low*, and *range* is multiplied by the frequency.
4. While *low* and *low* + *range* have the same top byte, *code*, *low* and *range* move up by 8 bits, and the next byte comes in at the bottom of *code*.
5. While *range* isn't above *mask*, *range* becomes (*mask* less the bits of *low* under *mask*) × 256, and *code* and *low* move up by 8 bits as in step 4.

**Filter.** The planes hold differences. The first row and the first column are plain. Every other value is added to a guess, less 128. The guess is that of the Paeth filter of PNG, from the left, the upper and the upper left neighbour. At the end the planes are turned into colours: 128 is taken from the blue and the red value, a quarter of their sum, with sign and rounded down, is taken from the green one, and then green is added to both.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageMCG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/FC01/ImageMCG.cs)
- [arc_unpacker, `mcg_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/fc01/mcg_image_decoder.cc)
- [piaradish, notes on the formats](https://github.com/blitzmikyu/piaradish/blob/c4bab16cc56f4af96d87b154d763194cb5b37e98/docs/pia2-asset-formats.md)
