---
id: candy-soft-epf
name: "Candy Soft EPF picture"
also_known_as: ["EPF"]
kinds: ["raster"]
extensions: ["epf"]
mime_types: []
platforms: ["Windows"]
developers: ["Candy Soft", "Interheart"]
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
needs: ["date", "samples", "documentation", "original software"]
---

# Candy Soft EPF picture

A packed picture from games of the Japanese makers Interheart and Candy Soft, with 1 to 32 bits per pixel. The pixels are stored in blocks, column by column.

## How to recognise it

There is no signature. The first two bytes are the size of the header, high byte first: 00 0A or 00 0E.

## Versions and variants

| Header | Has a place on the screen |
|---|---|
| 10 bytes | no |
| 14 bytes | yes |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows both kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageCandy.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Interheart/ImageCandy.cs). A search of public code found only ports of this reader.

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for the maker and for games that GARbro's list names, without a result. The [site of the maker](https://web.archive.org/web/20081218095115/http://www.candysoft.jp/ohp/main.htm), saved in 2008, has pages on its games and downloads; the first page of the downloads is not in the web archive.

## Related formats

- [Interheart KG picture](../i/interheart-kg.md), [Interheart HMP hover map](../i/interheart-hmp.md), [Candy Soft BMPRLE picture](../c/candy-soft-bmprle.md): other pictures of the makers

## Technical specification

The numbers of the header have the high byte first, which is unusual on Windows.

| Offset, 14 bytes | Offset, 10 bytes | Size | Meaning |
|---|---|---|---|
| 0x00 | 0x00 | 2 | size of the header |
| 0x02 | | 2 + 2 | place on the screen, x and y |
| 0x06 | 0x02 | 2 | width |
| 0x08 | 0x04 | 2 | height |
| 0x0A | 0x06 | 1 | bits per pixel |
| 0x0B | 0x07 | 1 | version, 1 or 2 |
| 0x0C | 0x08 | 2 | number of colours in the palette |

The palette follows, if there is one, with four bytes for a colour: an unused byte, red, green, blue. Then come the packed pixels.

They are packed with a kind of LZSS. The window has 4,096 bytes, filled with zeroes, and writing starts at 0. A flag byte, read from the lowest bit, says for eight items whether each is a plain byte (1) or a copy (0). A copy is a number of two bytes, low byte first: the low four bits plus 3 are the length, the high twelve bits are the place in the window.

| Bits per pixel | Pixel |
|---|---|
| 1 | one bit, rows filled up to whole bytes, in normal order |
| 8 | one byte |
| 24, and 32 with version 1 | red, green, blue |
| 32 with version 2 | alpha, red, green, blue |

Except with 1 bit, the picture is cut into square blocks, 144 pixels wide with 8 bits per pixel and 80 pixels wide else. The blocks go from left to right and from top to bottom; those at the right and bottom edge are cut off. Inside a block the pixels go down each column, and the columns from left to right.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageCandy.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Interheart/ImageCandy.cs)
