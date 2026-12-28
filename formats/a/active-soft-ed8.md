---
id: active-soft-ed8
name: "Active Soft ED8"
also_known_as: ["ED8", "SAL"]
kinds: ["raster"]
extensions: ["ed8", "sal"]
mime_types: []
platforms: ["Windows"]
developers: ["Active Soft"]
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

# Active Soft ED8

Pictures with up to 256 colours from visual novels by Active Soft. They are used next to the full-colour EDT files.

## How to recognise it

The first 10 bytes are `.8Bit`, then `8D 5D 8C CB` (two Japanese characters in Shift-JIS) and a zero.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | turns it into PNG |
| [Crass](https://github.com/shangjiaxuan/Crass-source) | unpacks archives and turns the picture into a BMP |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageEDT.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/ActiveSoft/ImageEDT.cs): holds both formats
- [arc_unpacker, `ed8_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/active_soft/ed8_image_decoder.cc): the same reading
- [Crass, `A98SYS ENGINE.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/A98SYS%20ENGINE/A98SYS%20ENGINE.cpp): the same packing, and more header fields

## Samples

None recorded yet.

## Original software

None linked. In December 2026 archive.org had games of this maker; they were left out here, and whether they hold files of this kind was not checked. The address of the maker's site was not found.

## Related formats

- [Active Soft EDT](active-soft-edt.md): the format for 24 bits

## Technical specification

Little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 10 | signature |
| 14 | 2 | width |
| 16 | 2 | height |
| 10 | 2 | 256 in the files that Crass can read |
| 18 | 4 | number of colours, at most 256. Crass reads only two bytes here, and takes the next two as the size of a block between palette and bits, 0 or 4 |
| 22 | 4 | size of the packed bits |
| 26 | | palette of 3 bytes a colour: blue, green, red; then the bits |

One byte a pixel, top row first. Bits are read from the lowest bit of each byte; a number made of several bits has its highest bit first.

1. Read 8 bits: one pixel.
2. Read a bit. If it is 1, go back to step 1.
3. Read a code for a pixel nearby, then a length, and copy. Do this again until the code is the same as the one just before it. Then go back to step 1.

| Bits | Code |
|---|---|
| `0 a` | a (0 or 1) |
| `1 0 b a` | 2 to 5: 2(b + 1) + a |
| `1 1 c b a` | 6 to 13: 2(2(c + 1) + b + 1) + a |

| Code | Pixel (to the right, down) | Code | Pixel |
|---|---|---|---|
| 0 | -1, 0 | 7 | 2, -1 |
| 1 | 0, -1 | 8 | -2, -2 |
| 2 | -2, 0 | 9 | -1, -2 |
| 3 | -1, -1 | 10 | 1, -2 |
| 4 | 1, -1 | 11 | 2, -2 |
| 5 | 0, -2 | 12 | 0, -3 |
| 6 | -2, -1 | 13 | -1, -3 |

The length is written as in [EDT](active-soft-edt.md): ones up to a zero, then as many bits, with a 1 in front. For codes from 2 on, add 1.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageEDT.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/ActiveSoft/ImageEDT.cs)
- [arc_unpacker, `ed8_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/active_soft/ed8_image_decoder.cc)
- [Crass, `A98SYS ENGINE.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/A98SYS%20ENGINE/A98SYS%20ENGINE.cpp)
