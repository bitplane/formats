---
id: advsys3-gwd
name: "AdvSys3 GWD"
also_known_as: ["GWD"]
kinds: ["raster"]
extensions: ["gwd"]
mime_types: []
platforms: ["Windows"]
developers: []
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

# AdvSys3 GWD

Pictures from visual novels with the AdvSys3 engine, in 24-bit colour or in shades of grey. A second picture of the same kind can follow in the file as a mask.

## How to recognise it

The letters `GWD` stand at offset 4, after a size.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | turns it into PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageGWD.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/AdvSys/ImageGWD.cs): layout and packing.
- [arc_unpacker, `tabito/gwd_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/tabito/gwd_image_decoder.cc): the same layout and packing, and the mask as a second picture
- [Crass, `AdvSys.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/AdvSys/AdvSys.cpp): names the header fields only

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched for the engine and for the games that GARbro names.

## Related formats

- [AdvSys GR2](advsys-gr2.md): from an earlier engine of the same name

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | size of the picture data, counted from offset 4, little-endian |
| 4 | 3 | `GWD` |
| 7 | 2 | width, big-endian |
| 9 | 2 | height, big-endian |
| 11 | 1 | bits a pixel: 8 or 24 |
| 12 | | packed pixels |

**Rows:** the top row comes first. With 24 bits each row is stored three times: all blue bytes, then all green, then all red. The bits run on without a gap; the highest bit of a byte comes first.

**A row of one colour** is a list of groups until the row is full:

1. 3 bits: how many bits each number has, less one; 0 means that all numbers in the group are zero.
2. The count: zero bits up to the first 1, plus one, give a length n. Then n bits, plus 2^n, less 1, is the number of pixels in the group.
3. The numbers, each with the bits from step 1.

**Differences:** the first number of a row is the first byte itself. For the others, let p be the byte before. If p is 128 or more, use 255 - p in its place, and take 255 less the result at the end. A number larger than 2p is the byte itself. If it is not, an odd number d means p + (d + 1) / 2, and an even one p - d / 2.

**Mask:** at the end of the picture data there may be one byte with the value 1, and then a whole second GWD picture (arc_unpacker takes any value but 0 for 1), with a size of its own, 8 bits a pixel and the same width and height. Its bytes are turned round: 0 is solid and 255 is clear.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageGWD.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/AdvSys/ImageGWD.cs)
- [arc_unpacker, `tabito/gwd_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/tabito/gwd_image_decoder.cc)
- [Crass, `AdvSys.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/AdvSys/AdvSys.cpp)
