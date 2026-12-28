---
id: dagor-ddsx
name: "DDSx (Dagor Engine)"
also_known_as: ["DDSX"]
kinds: ["texture"]
extensions: ["ddsx"]
mime_types: []
platforms: ["Windows"]
developers: ["Gaijin Entertainment"]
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
needs: ["date", "samples", "documentation"]
---

# DDSx (Dagor Engine)

Textures of the Dagor Engine, the game engine of Gaijin Entertainment, which made War Thunder. A file holds the same pixels as a [DDS file](../d/directdraw-surface.md), behind a header of its own, and is mostly compressed as a whole. Gaijin has published the engine's source code.

## How to recognise it

The file starts with the letters `DDSx`.

## Versions and variants

The pixels can be plain, or packed with zlib, 7-Zip's LZMA, Zstandard or Oodle. A flag in the header says which.

## What opens it

| Program | What it does |
|---|---|
| [ddsx2dds](https://github.com/GaijinEntertainment/DagorEngine/blob/9639942de5a8e5b01d91977f60ed82cda22d5f41/prog/tools/converters/ddsx2dds/ddsx2dds.cpp) | Gaijin's own converter to DDS, as source code |
| [wt-tools](https://github.com/klensy/wt-tools) | changes the files of War Thunder to DDS; needs Oodle's library from the game for that packing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [`ddsxTex.h`](https://github.com/GaijinEntertainment/DagorEngine/blob/9639942de5a8e5b01d91977f60ed82cda22d5f41/prog/engine/sharedInclude/3d/ddsxTex.h), Gaijin: the header
- [`ddsxTexMipOrder.h`](https://github.com/GaijinEntertainment/DagorEngine/blob/9639942de5a8e5b01d91977f60ed82cda22d5f41/prog/engine/sharedInclude/3d/ddsxTexMipOrder.h), Gaijin: the order of the sizes
- [`ddsx2dds.cpp`](https://github.com/GaijinEntertainment/DagorEngine/blob/9639942de5a8e5b01d91977f60ed82cda22d5f41/prog/tools/converters/ddsx2dds/ddsx2dds.cpp), Gaijin
- [TrID's list](https://mark0.net/soft-trid-deflist-d.html)

## Samples

None recorded yet.

## Original software

The [Dagor Engine](https://github.com/GaijinEntertainment/DagorEngine), Gaijin Entertainment.

## Related formats

- [DirectDraw Surface](../d/directdraw-surface.md): the format that these files are made from and changed back to

## Technical specification

From Gaijin's source code. All numbers are little-endian. The header has 32 bytes:

| Offset | Size | Contents |
|---|---|---|
| 0 | 4 | `DDSx` |
| 4 | 4 | pixel format: a number of Direct3D 9 or four letters such as `DXT1` |
| 8 | 4 | flags |
| 12 | 2 | width |
| 14 | 2 | height |
| 16 | 1 | number of sizes (mipmaps) |
| 17 | 1 | number of sizes kept in a separate high quality part |
| 18 | 2 | depth |
| 20 | 2 | bits per pixel |
| 22 | 1 | sizes to skip: low 4 bits for low quality, high 4 bits for medium |
| 23 | 1 | low 4 bits: kind of block, see below; high 4 bits: sizes to skip for ultra low quality |
| 24 | 4 | length of the unpacked data |
| 28 | 4 | length of the packed data |

If everything after the four letters is zero the texture is empty. The data follow the header. Their length is the packed one if the file is compressed, and the unpacked one if not.

**Flags**

| Value (hex) | Meaning |
|---|---|
| 0000000F | what happens beyond the left and right edge: 1 repeat, 2 mirror, 3 clamp, 4 border colour, 5 mirror once. 0 counts as 1 |
| 000000F0 | the same for the upper and lower edge |
| 00000100 | contiguous mipmaps |
| 00000200 | not packed |
| 00000400 | border |
| 00000800 | cube map |
| 00001000 | volume |
| 00002000, 00004000 | smaller sizes are to be made with a box filter or a Kaiser filter |
| 00008000 | gamma 1 |
| 00010000 | keep a copy in main memory |
| 00020000 | needs the paired base texture |
| 00040000 | sizes in reversed order |
| 00080000 | this is the high quality part |
| 00100000 | format for mobile devices |
| 00200000 | array |
| E0000000 | packing: 00000000 none, 20000000 Zstandard, 40000000 7-Zip (LZMA), 60000000 Oodle, 80000000 zlib |

**Length of one size.** If the kind of block is 0: width × height × bits per pixel ÷ 8. Otherwise the blocks are 4×4 pixels, at least one each way. Kind 3 has 8 bytes per block and kind 4 has 16. With the flag for mobile devices, kinds 5, 6 and 7 are ASTC blocks of 4×4, 8×8 and 12×12 pixels, 16 bytes each.

**Order of the sizes.** Without the flag for the reversed order the largest is first, and a cube map has six faces, each with all its sizes. With the flag the smallest is first, and a cube map has the six faces of one size, then those of the next. If one of the two filter flags is set, only the largest size is stored.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [`ddsxTex.h`](https://github.com/GaijinEntertainment/DagorEngine/blob/9639942de5a8e5b01d91977f60ed82cda22d5f41/prog/engine/sharedInclude/3d/ddsxTex.h)
- [`ddsxTexMipOrder.h`](https://github.com/GaijinEntertainment/DagorEngine/blob/9639942de5a8e5b01d91977f60ed82cda22d5f41/prog/engine/sharedInclude/3d/ddsxTexMipOrder.h)
- [`ddsx2dds.cpp`](https://github.com/GaijinEntertainment/DagorEngine/blob/9639942de5a8e5b01d91977f60ed82cda22d5f41/prog/tools/converters/ddsx2dds/ddsx2dds.cpp)
- [TrID's list](https://mark0.net/soft-trid-deflist-d.html)
- [Dagor Engine, `README.md`](https://github.com/GaijinEntertainment/DagorEngine/blob/9639942de5a8e5b01d91977f60ed82cda22d5f41/README.md): the toolkit runs on Windows 10
