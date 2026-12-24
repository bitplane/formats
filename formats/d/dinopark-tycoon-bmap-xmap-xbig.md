---
id: dinopark-tycoon-bmap-xmap-xbig
name: "DinoPark Tycoon pictures (BMap, XMap, XBig)"
also_known_as: ["BMap", "XMap", "XBig"]
kinds: ["game graphics, sprite or bitmap font", "raster"]
extensions: ["rsrc"]
mime_types: []
platforms: ["Classic Mac OS"]
developers: ["Manley & Associates"]
first_released: "1993"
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

# DinoPark Tycoon pictures (BMap, XMap, XBig)

Pictures of the Macintosh version of the game DinoPark Tycoon. They hold bitmap records of the drawing library QuickDraw. `BMap` is one black and white picture with an outline that serves as a mask, `XBig` holds up to four black and white pictures, and `XMap` is one in colour. The last two can be packed.

## How to recognise it

Resources of the type `BMap`, `XMap` or `XBig`. If an `XMap` or `XBig` is packed, it starts with the letters `LZSS` or `RLE ` (with a space).

## Versions and variants

| Resource type | Contents | Packed |
|---|---|---|
| `BMap` | 1 bit per pixel, with a mask | no |
| `XBig` | up to four pictures with 1 bit per pixel | maybe |
| `XMap` | colour, with a mask | maybe |

Some `XMap` resources are inside archives of the type `CBag`.

## What opens it

| Program | What it does |
|---|---|
| resource_dasm | tools for Macintosh resources (C++); `render_sprite` with `--BMap`, `--XBig` or `--XMap` saves the pictures. `XMap` needs a colour table from the game |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [resource_dasm, `DinoParkTycoon-BMap-XMap-XBig.cc`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/SpriteDecoders/DinoParkTycoon-BMap-XMap-XBig.cc): the three decoders
- [resource_dasm, `DinoParkTycoon-LZSS-RLE.cc`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/DataCodecs/DinoParkTycoon-LZSS-RLE.cc): the packing

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Blobbo pictures (BTMP and PMP8)](../b/blobbo-btmp-pmp8.md), [MECC Imag picture sets](../m/mecc-imag.md), [Swamp Gas PPic pictures](../s/swampgas-ppic.md): other games that store QuickDraw records
- [PICT](../p/pict.md): the usual Macintosh picture

## Technical specification

Numbers have the high byte first, except where noted.

**BMap.** A QuickDraw `BitMap` record of 14 bytes (address, bytes per row, rectangle), 4 unknown bytes, the 32-bit size of the pixels, the 32-bit size of the mask, the pixels, then a QuickDraw region, which says what isn't clear.

**XBig.** Four `BitMap` records, the 32-bit size of the pixels, then the pixels of the four pictures. A picture that isn't used has a record of zeros.

**XMap.** 8 unknown bytes, a QuickDraw `PixMap` record, a region of unknown purpose, the 32-bit size of the pixels, the 32-bit size of the mask, the pixels, then the region that serves as the mask. The pixels are numbers in a colour table that is stored elsewhere.

**Packing.** A header of 16 bytes: `LZSS` or `RLE `, the 32-bit packed size, the 32-bit unpacked size and 4 bytes of 0.

*LZSS:* a control byte says what the next eight items are, lowest bit first. 1 is one byte to copy as it is. 0 is a 16-bit number with the **low** byte first: the lower 6 bits + 3 are the length, the upper 10 bits the distance back from the point being written.

*RLE:* a control byte n. From 128 on the next byte is written 257 − n times. Below 128 the next n + 1 bytes are copied.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia, DinoPark Tycoon](https://en.wikipedia.org/wiki/DinoPark_Tycoon): made by Manley & Associates, published by MECC in 1993
- [resource_dasm, `README.md`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/README.md): `CBag` archives
- [resource_dasm, `DinoParkTycoon-BMap-XMap-XBig.cc`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/SpriteDecoders/DinoParkTycoon-BMap-XMap-XBig.cc)
- [resource_dasm, `DinoParkTycoon-LZSS-RLE.cc`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/DataCodecs/DinoParkTycoon-LZSS-RLE.cc)
