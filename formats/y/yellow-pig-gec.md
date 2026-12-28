---
id: yellow-pig-gec
name: "Yellow Pig GEC"
also_known_as: []
kinds: ["raster"]
extensions: ["gec"]
mime_types: []
platforms: ["Windows"]
developers: ["Yellow Pig"]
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

# Yellow Pig GEC

Pictures with 24 bits a pixel and an optional mask, from visual novels by Yellow Pig. They are packed with a Burrows-Wheeler sort, which is rare in game pictures. Crass names the engine ラムダ (Lambda) and Kyoya Yuro as holder of the rights.

## How to recognise it

No signature. The first byte is 0 or 1. Then come a position and a size, 2 bytes each.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |
| [Crass](https://github.com/shangjiaxuan/Crass-source) | unpacks archives and turns the picture into a BMP |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageGEC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Banana/ImageGEC.cs)
- [Crass, `YELLOWPIG.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/YELLOWPIG/YELLOWPIG.cpp): the header and the same packing; written in 2008

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched for the maker and for the games that GARbro names.

## Related formats

None known.

## Technical specification

Little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | 1 if there is a mask |
| 1 | 2 | left edge on a screen of 640 x 480 |
| 3 | 2 | top edge |
| 5 | 2 | width |
| 7 | 2 | height |
| 9 | 4 | place of the mask, counted from the start of the bits |
| 13 | 4 | place of the plain bytes, counted from the start of the bits |
| 17 | 12 | only with a mask: 4 bytes that GARbro skips, then the width and height of the mask (2 bytes each) and the place of its plain bytes, counted from its own bits (4 bytes) |
| 17 or 29 | | bits |

Pixels are blue, green, red, bottom row first. Bits are read from 32-bit words, lowest bit first. **Numbers** are in Elias gamma code: n zeroes, a one, then n more bits.

The picture is cut into blocks of up to 65,535 bytes. A bit starts each block.

- **1, sorted block:** two bytes more than the block are unpacked: a bit 1 and a number is that value, a bit 0 and a number is that many zeroes. The values then go through a move-to-front list, which starts as 0 to 255 and is kept from block to block. A value above 1 moves its entry to the second place. The value 1 moves its entry to the front, but only if the value before wasn't 0; the first value of a block counts as having such a one before it. The first two bytes of the result are a start index, low byte first, for undoing the Burrows-Wheeler sort of the rest: a list of the places of all bytes is made, sorted by the value of the byte and, for equal values, by place. With *p* = list[start index], the byte at *p* is written, then *p* becomes list[*p*], and so on.
- **0, runs of pixels:** a bit 0 is one plain pixel. A bit 1 and a number is a pixel that is repeated that often. The pixels themselves are plain bytes from the place given at 13.

**Mask:** a bit 0 is one plain byte, a bit 1 and a number is a byte that is repeated that often. The mask has its own size, bottom row first, and the picture lies on it at the position given in the header.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageGEC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Banana/ImageGEC.cs)
- [Crass, `YELLOWPIG.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/YELLOWPIG/YELLOWPIG.cpp)
