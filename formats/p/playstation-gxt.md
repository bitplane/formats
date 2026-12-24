---
id: playstation-gxt
name: "PlayStation GXT (Vita)"
also_known_as: []
kinds: ["texture"]
extensions: ["gxt"]
mime_types: []
platforms: ["PlayStation Vita"]
developers: ["Sony"]
first_released: "2011"
date_basis: "sourced limit: the year the console came out"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# PlayStation GXT (Vita)

A texture file used in PlayStation Vita games. It can hold several textures.

## How to recognise it

Begins `GXT`.

## Versions and variants

| Version number in the file | Scarlet's name |
|---|---|
| 0x10000001 | 1.01 |
| 0x10000002 | 2.01 |
| 0x10000003 | 3.01 |

The description of each texture differs between them. From [Scarlet](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/GXT.cs).

## What opens it

| Program | What it does |
|---|---|
| Scarlet | reads the three versions above; converts to PNG |
| GXTConvert | older converter to PNG by the same author; its page sends users to Scarlet |
| [GARbro](https://github.com/crskycode/GARbro) | shows the first texture of a file, if it is DXT5 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Scarlet: `GXT.cs`](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/GXT.cs)
- [GXTConvert](https://github.com/xdanieldzd/GXTConvert), with a list of games that use the format
- [GARbro, `Cri/ImageGXT.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Cri/ImageGXT.cs): reads version 0x10000003 with DXT5 only
- [GXTConvert, `FileFormat`](https://github.com/xdanieldzd/GXTConvert/tree/85821e7b9e5b1d0464404eec78d320c3a0e87deb/GXTConvert/FileFormat): the header, the textures and the BUV block
- [Scarlet, `PSVita.cs`](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet/Platform/Sony/PSVita.cs): all pixel formats
- [arc_unpacker, `gxt_image_archive_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/playstation/gxt_image_archive_decoder.cc): the same header; writes the pixels as grey values

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [GNF](../p/playstation-4-gnf.md): the PlayStation 4 texture file

## Technical specification

All numbers have the low byte first. From the source of GXTConvert, Scarlet and GARbro, which agree.

**Header**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `GXT` and a zero byte |
| 4 | 4 | version |
| 8 | 4 | number of textures |
| 12 | 4 | place of the texture data |
| 16 | 4 | size of the texture data |
| 20 | 4 | number of palettes with 16 colours |
| 24 | 4 | number of palettes with 256 colours |
| 28 | 4 | not used |

**Texture.** 32 bytes for each, after the header. This is version 0x10000003:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | place of the pixels in the file |
| 4 | 4 | their size |
| 8 | 4 | number of the palette, -1 = none |
| 12 | 4 | flags; not explained |
| 16 | 4 | order of the pixels, see below |
| 20 | 4 | pixel format |
| 24 | 2 | width |
| 26 | 2 | height |
| 28 | 4 | not known |

In the two older versions the last 16 bytes are four u32 with other contents. In the second, bits 16 to 19 are the power of two of the width, bits 0 to 3 that of the height, and bits 24 to 27 the pixel format, to which 80000000 hex is added in the table below; the third is the order of the pixels. GXTConvert's author marks this part as not checked.

| Order | Meaning |
|---|---|
| 0 | swizzled (Z order) |
| 40000000 hex | cube, swizzled too |
| 60000000 hex | rows |
| 80000000 hex | tiles |
| C0000000 hex | rows with a length of their own |

**Pixel format.** The top byte is the kind of pixel, and bits 12 to 15 are the order of the channels in it. Some of the kinds:

| Top byte (hex) | Kind |
|---|---|
| 00 | 8 bits, one channel |
| 02 | 4, 4, 4, 4 bits |
| 04 | 1, 5, 5, 5 bits |
| 05 | 5, 6, 5 bits |
| 0C | 8, 8, 8, 8 bits |
| 80, 81 | PVRTC, 2 and 4 bits for each pixel |
| 82, 83 | PVRTC-II, the same |
| 85, 86, 87 | DXT1, DXT3, DXT5 |
| 94, 95 | palette with 16 and 256 colours |
| 98 | 8, 8, 8 bits |

The list is shortened. Scarlet's `PSVita.cs` names all 46.

**Swizzled textures.** The pixels, or the 4 x 4 blocks of the DXT kinds, are stored in Z order in squares. The lowest bit of the running number belongs to the row, the next one to the column, and so on. The side of a square is the shorter side of the texture. The squares follow each other along the longer side. The sides are rounded up to powers of two.

**Palettes.** They are the last part of the texture data: first all palettes of 16 colours, then all of 256 colours, with four bytes for each colour.

**BUV.** After the last texture description there can be a block with the text `BUV` and a zero byte, a u32 with the number of entries, and 12 bytes for each: u16 left edge, top edge, width and height, an i16 with the number of a palette, and a u16 that isn't known. Each entry names a rectangle in the texture.

## Open questions and notes

- The date is that of the console.

## Sources

- Date: <https://en.wikipedia.org/wiki/PlayStation_Vita>
- <https://github.com/xdanieldzd/GXTConvert>
- [Scarlet, `GXT.cs`](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/GXT.cs)
- [GARbro, `Cri/ImageGXT.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Cri/ImageGXT.cs)
- [GXTConvert, `FileFormat`](https://github.com/xdanieldzd/GXTConvert/tree/85821e7b9e5b1d0464404eec78d320c3a0e87deb/GXTConvert/FileFormat)
- [Scarlet, `PSVita.cs`](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet/Platform/Sony/PSVita.cs)
- [arc_unpacker, `gxt_image_archive_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/playstation/gxt_image_archive_decoder.cc)
