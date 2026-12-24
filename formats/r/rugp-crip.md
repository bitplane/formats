---
id: rugp-crip
name: "rUGP CRip picture"
also_known_as: ["RIP", "SIA"]
kinds: ["raster"]
extensions: ["rip", "sia"]
mime_types: []
platforms: ["Windows"]
developers: ["relic", "âge"]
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

# rUGP CRip picture

A packed picture of rUGP (relic Unified Game Platform), a visual novel system used by the Japanese maker âge. The program writes its objects with their class names, and `CRip` is the name of this one. It holds a mask of 8 bits, a colour picture, or a colour picture with transparency.

## How to recognise it

Picture files begin with A4 CB F6 29, like all single objects of this system. The class name `CRip` follows a few bytes later. Inside a `.rio` archive the objects usually have no signature.

## Versions and variants

| Kind (lowest byte of the flags) | Pixels |
|---|---|
| 1 | one byte, packed with runs |
| 2 | colour; the third byte of the flags says how it is packed (1, 2 or 3) |
| 3 | colour with transparency |

The newer classes `CRip007` and `Cr6Ti` are packed in another way: see [rUGP CRip007 and Cr6Ti picture](../r/rugp-crip007.md).

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows all kinds except kind 2 with packing 2 |
| [VisualNoveltools](https://github.com/yy487/VisualNoveltools/blob/d5df8524610d11c08ee8f5c4aa42a7e8772d8fd9/rugp/%E8%9E%BA%E6%97%8B%E5%9B%9E%E5%BB%8ARUGP5.8/rip_image.py) | turns kind 1 into PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageRIP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/rUGP/ImageRIP.cs): all kinds
- [GARbro, `ArcRIO.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/rUGP/ArcRIO.cs): how objects and class names are written
- [VisualNoveltools, `rip_image.py`](https://github.com/yy487/VisualNoveltools/blob/d5df8524610d11c08ee8f5c4aa42a7e8772d8fd9/rugp/%E8%9E%BA%E6%97%8B%E5%9B%9E%E5%BB%8ARUGP5.8/rip_image.py): the header and kind 1, with checks
- [chinesize, `rip.cpp`](https://github.com/regomne/chinesize/blob/0c7be6eed8e1a0c5ab7b25024fc5e21125967c7f/Rugp/alterdec/src2/rip.cpp): the header and kind 1

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [rUGP CRip007 and Cr6Ti picture](../r/rugp-crip007.md): the packing of newer versions
- [rUGP CS5i picture](../r/rugp-cs5i.md): pictures without packing

## Technical specification

**Start of a file.** A single object starts with the signature, a 2-byte number and, if that is 0x11 or more, another 2 bytes. The class follows: FF FF, a 2-byte version, a 2-byte length and the name. Some files hide the name.

**Object.** All numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | version |
| 0x04 | 4 | x, y, 2 bytes each |
| 0x08 | 4 | width, height, 2 bytes each |
| 0x0C | 4 | width, height of the visible part, 2 bytes each; the size of the picture in kind 3 |
| 0x10 | 4 | flags: kind in the lowest byte, packing in the third |
| 0x14 | 4 | length of the packed data |
| 0x18 | 4 | not known |
| 0x1C | | packed data |

**Kind 1.** Each row starts with the value 0. A count byte writes that many pixels of the value. If the row isn't full, the next byte is the new value. The top row comes first. In the files that VisualNoveltools reads, the values are numbers of areas, not shades of grey.

**Kind 2.** The bits are read from the highest one of each byte. The bottom row comes first. One bit per pixel: 0 = the same colour as before, 1 = new blue, green and red follow. The colour starts as black and is kept from row to row. Each new colour value is coded from the one before it, v, with its two lowest bits set to 0:

| Bits | v from 8 to 0xF8 | v = 0 | v = 4 | v = 0xFC |
|---|---|---|---|---|
| 0 | | v | (one more bit) × 4 | v |
| 00 | v | | | |
| 01 | 6 bits × 4 | | | |
| 10 | | 6 bits × 4 | 6 bits × 4 | 6 bits × 4 |
| 100, 101 | v + 4, v − 4 | | | |
| 110 | | 4 | 8 | 0xF8 |
| 1100, 1101 | v + 8, v − 8 | | | |
| 1110, 1111 | | 8, 12 | 12, 16 | 0xF4, 0xF0 |
| 111 and two bits | 00 = v + 16, 01 = v − 16, 10 = v + 24, 11 = v − 24, held between 0 and 0xFC | | | |

With packing 1 all three colours use this table. With packing 3, blue and red use it and get 3 added at the end. Green keeps 7 bits: it always uses the first column, with the steps 2, 4, 8 and 12 in place of 4, 8, 16 and 24, and gets 1 added.

**Kind 3.** The data start with a 4-byte number: the place of the run lengths. The bits stand between. Each row begins clear. A byte from the run lengths says how many pixels keep the current opacity. After it, if the row isn't full, bits give the next opacity: 1 and 7 bits = that number × 2 + 1; 01 = 255; 00 = 0. Clear pixels have no other data. The others have one bit each, as in kind 2, and the new colours use the first column of the table for every v, with 3 added. The top row comes first, and the colour starts as black in each row.

## Open questions and notes

- GARbro's code gives 0x1F0 for the code 1111 after 0xFC. The ninth bit falls away when the value is stored as a byte, except that it can touch the next colour.

## Sources

- Date: no source
- [GARbro, `ImageRIP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/rUGP/ImageRIP.cs)
- [GARbro, `ArcRIO.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/rUGP/ArcRIO.cs)
- [VisualNoveltools, `rip_image.py`](https://github.com/yy487/VisualNoveltools/blob/d5df8524610d11c08ee8f5c4aa42a7e8772d8fd9/rugp/%E8%9E%BA%E6%97%8B%E5%9B%9E%E5%BB%8ARUGP5.8/rip_image.py)
- [chinesize, `rip.cpp`](https://github.com/regomne/chinesize/blob/0c7be6eed8e1a0c5ab7b25024fc5e21125967c7f/Rugp/alterdec/src2/rip.cpp)
