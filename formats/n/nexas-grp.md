---
id: nexas-grp
name: "NeXAS GRP picture"
also_known_as: ["GR1", "GR2", "GR3", "BaldrX GRP"]
kinds: ["raster"]
extensions: ["grp"]
mime_types: []
platforms: ["Windows"]
developers: ["GIGA"]
first_released: "<=2008"
date_basis: "sourced limit: the date of the oldest program that has it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "documentation"]
---

# NeXAS GRP picture

A picture of NeXAS, the engine of the Japanese game maker GIGA. It has 8, 16, 24 or 32 bits per pixel, plain or packed.

## How to recognise it

The file starts with `GR1`, `GR2` or `GR3`, and the two bytes after it are the bits per pixel.

## Versions and variants

| Signature | Pixels |
|---|---|
| `GR1` | not packed; 16 bits are 5-5-5 |
| `GR2` | packed, copies of up to 32 bytes; 16 bits are 5-6-5 |
| `GR3` | packed, copies of up to 8 bytes; 16 bits are 5-5-5 |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows all kinds |
| [Crass](https://github.com/shangjiaxuan/Crass-source) | unpacks archives and turns `GR1` and `GR2` into BMP |
| [OpenNeXAS](https://github.com/kagaminehaku/OpenNeXAS) | an open rebuild of the engine; reads all kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageGRP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Nexas/ImageGRP.cs)
- [Crass, `BaldrX.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/BaldrX/BaldrX.cpp): from March 2008; names GIGA as the maker
- [OpenNeXAS, `grp_image.cpp`](https://github.com/kagaminehaku/OpenNeXAS/blob/03d0119c3f6354adeea9fffcfbeaa9b027359773/src/OpenNeXAS.Core/src/formats/grp_image.cpp)

## Samples

- [Baldr Bullet Revellion](https://archive.org/details/baldr-bullet-revellion): has `.grp` files such as `BBREVELLION/BMP/ADV/CHR_00.grp`
- [Baldr Fist](https://archive.org/details/baldrfist): has `.grp` files such as `BALFIS/AdvGrp/op/OP_02.grp`; whether files of this age are already of this kind isn't known

## Original software

- [Baldr Force EXE](https://archive.org/details/ps-2-c-00000-baldr-force-exe-japan-ps-2-classic) (PlayStation 2), Japanese. Changed copy: converted for the PlayStation 3; no unchanged copy was found
- [Baldr Fist](https://archive.org/details/baldrfist) (GIGA, December 1999, Windows)
- [Baldr Bullet Revellion](https://archive.org/details/baldr-bullet-revellion) (GIGA, September 2006, Windows)

The two Windows games are for adults. None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 3 | `GR1`, `GR2` or `GR3` |
| 0x03 | 2 | bits per pixel: 8, 15, 16, 24 or 32 |
| 0x05 | 4 | width |
| 0x09 | 4 | height |
| 0x0D | | `GR1`: pixels |

In `GR2` and `GR3` the header goes on:

| Offset | Size | Meaning |
|---|---|---|
| 0x0D | 4 | length after unpacking |
| 0x11 | 4 | number of flag bits, *n* |
| 0x15 | (*n* + 7) / 8 | flag bits |
| | 4 | length of the packed data |
| | | packed data |

**Packing.** The flags are read from the lowest bit of each byte. 0 means one plain byte from the packed data. 1 means a copy, in a number of two bytes:

| Kind | Length | Distance |
|---|---|---|
| `GR2` | lower 5 bits, plus 1 | upper 11 bits, plus 1 |
| `GR3` | lower 3 bits, plus 1 | upper 13 bits, plus 1 |

The distance goes back in the finished output; 1 is the byte just before. There is no window with a start value.

With 8 bits the palette of 256 colours, red, green, blue, follows the pixels in the unpacked data. With 24 and 32 bits the order is blue, green, red (and alpha). The top row comes first.

## Open questions and notes

- **16 bits:** Crass takes 16 as 5-6-5 and 15 as 5-5-5, and has a switch for one game whose 16-bit pictures are 5-5-5. GARbro and OpenNeXAS choose by the signature.

## Sources

- [GARbro, `ImageGRP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Nexas/ImageGRP.cs)
- [Crass, `BaldrX.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/BaldrX/BaldrX.cpp)
- [OpenNeXAS, `grp_image.cpp`](https://github.com/kagaminehaku/OpenNeXAS/blob/03d0119c3f6354adeea9fffcfbeaa9b027359773/src/OpenNeXAS.Core/src/formats/grp_image.cpp)
