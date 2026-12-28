---
id: c4-engine-gd
name: "C4 engine GD"
also_known_as: ["GD2", "GD3"]
kinds: ["raster"]
extensions: ["gd"]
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

# C4 engine GD

Full-screen pictures with 24 bits a pixel from the visual novel engine C4. The size isn't stored: it follows from the signature. The older engine XEX by Complets packs its pictures in the same way.

## How to recognise it

Starts with `GD2` or `GD3` and the byte 1A. The pictures of XEX start with the letter `l` or `p` and the byte 1A. This has nothing to do with the [GD format of the GD library](../g/gd-image-format.md).

## Versions and variants

| Start | Engine | Size |
|---|---|---|
| `GD2` 1A | C4 | 640 x 480 |
| `GD3` 1A | C4 | 800 x 600 |
| `l` or `p`, 1A | XEX | 640 x 480 |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | turns the C4 pictures into PNG |
| [Crass](https://github.com/shangjiaxuan/Crass-source) | turns `GD3` pictures into BMP |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageGD.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/C4/ImageGD.cs): all three kinds
- [arc_unpacker, `gd_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/complets/gd_image_decoder.cc): the two C4 kinds
- [Crass, `C4.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/C4/C4.cpp): `GD3`

## Samples

None recorded yet.

## Original software

Not found. The titles on archive.org have no copy of the games that GARbro names.

## Related formats

None known.

## Technical specification

**C4:** after the 4 bytes of the signature stands a block that the readers skip. Its size is 3 x (width / 10) x (height / 10 - 1) bytes, as for a small preview. Then come a letter for the packing, one more byte, and the data.

**XEX:** the letter for the packing, the byte 1A, and the data.

Pixels are blue, green, red, bottom row first. Bits are read from the highest.

| Letter | Packing |
|---|---|
| `b` | plain (C4 only) |
| `l` | LZSS |
| `p` | runs and lines |

**`l`:** a bit 1 is followed by a plain byte. A bit 0 is followed by 16 bits of place and 4 bits with the length less 3: a copy from a window of 65,536 bytes. The window starts out full of zeroes, and writing starts at place 1. Bits are read from the top bit of each byte.

**`p`:** the picture is first filled with FF. Then this repeats:

1. The number of pixels to skip: 2 bits give 0 or 1. The value 2 means that 2 more bits follow, plus 2. The value 3 means that a row of ones follows: with n = 3 plus the number of ones, n more bits follow, and the skip is 2 to the power of n, plus these bits, less 2. An n of 24 or more ends the picture.
2. A colour of 3 bytes, for the pixel now reached.
3. A bit. If it is 1, a line goes down from this pixel, and every pixel on it gets the same colour. Each step goes one row further. 2 bits give the direction: 1 is one place to the left, 2 straight on, 3 one place to the right. The value 0 is followed by a bit: 0 ends the line, 1 is followed by one more bit, where 1 means two places to the right and 0 two to the left.
4. Go on with the next pixel.

At the end every pixel that is still FF FF FF takes the colour of the one before it, in the order of storage.

## Open questions and notes

- A white pixel can't be told from an empty one. Both readers give it the colour of the pixel before.

## Sources

- Date: no source
- [GARbro, `ImageGD.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/C4/ImageGD.cs)
- [arc_unpacker, `gd_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/complets/gd_image_decoder.cc)
- [Crass, `C4.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/C4/C4.cpp)
