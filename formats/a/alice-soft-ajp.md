---
id: alice-soft-ajp
name: "Alice Soft AJP"
also_known_as: ["AJP"]
kinds: ["raster"]
extensions: ["ajp"]
mime_types: []
platforms: ["Windows"]
developers: ["Alice Soft"]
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

# Alice Soft AJP

A JPEG picture with an optional mask, from games by the Japanese maker Alice Soft with its System 4 engine. The first 16 bytes of both parts are scrambled, so that ordinary viewers don't find the JPEG.

## How to recognise it

Starts with `AJP` and a zero byte.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | turns it into PNG |
| [alice-tools](https://github.com/nunuhara/alice-tools) | reads it with the library libsys4, in Linux and Windows |
| [Crass](https://github.com/shangjiaxuan/Crass-source) | unpacks archives and turns the picture into a BMP |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [libsys4, `ajp.c`](https://github.com/nunuhara/libsys4/blob/5fdced55735778bb5d5856041930dbbc70daba2d/src/ajp.c): from an open rebuild of the engine; the fullest account of the mask
- [GARbro, `ImageAJP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/AliceSoft/ImageAJP.cs)
- [arc_unpacker, `ajp_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/alice_soft/ajp_image_decoder.cc)
- [Crass, `System4.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/System4/System4.cpp): the header; the field at 8 is its size, 56 bytes

## Samples

None recorded yet.

## Original software

- [DALK Gaiden](https://archive.org/details/dalk-gaiden_202606), Alice Soft, 2002, for Windows, with the program `System40.exe`
- [Rance VI](https://archive.org/details/Rance_VI_Zeth_Houkai_Japan), the Japanese discs, for Windows
- Which kinds of picture these games hold was not checked

None of them was opened for this page.

## Related formats

- [Alice Soft PMS](alice-soft-pms.md): one of the forms of the mask
- [JPEG](../j/jpeg.md): the picture itself
- [Alice Soft QNT](../a/alice-soft-qnt.md)

## Technical specification

Little-endian, 4 bytes each.

| Offset | Meaning |
|---|---|
| 0 | `AJP` and a zero |
| 4 | version, 0 or more |
| 8 | size of the header, 56 (Crass) |
| 12 | width |
| 16 | height |
| 20 | where the JPEG starts |
| 24 | its size |
| 28 | where the mask starts |
| 32 | its size, 0 if there is none |
| 36 | size of the unpacked mask, only if the version is above 0 |

The first 16 bytes of the JPEG and of the mask are combined with a fixed row of 16 bytes by exclusive or. The row is the same in all files, in hex: 5D 91 AE 87 4A 56 41 CD 83 EC 4C 92 B5 CB 16 34. All other bytes are plain.

**Mask:** one byte a pixel, 255 is solid. It comes in one of three forms. libsys4 tells them apart by their first bytes after the exclusive or: `PM`, `RIFF`, or 78 hex for zlib. GARbro takes zlib if the number at 36 isn't 0, and a PMS if it is.

- a [PMS](alice-soft-pms.md) picture with 8 bits. GARbro uses the average of red, green and blue in the palette as the strength.
- a zlib stream of plain bytes, the top row first
- a WebP picture, of which only the alpha counts. Only libsys4 knows this one.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [libsys4, `ajp.c`](https://github.com/nunuhara/libsys4/blob/5fdced55735778bb5d5856041930dbbc70daba2d/src/ajp.c)
- [GARbro, `ImageAJP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/AliceSoft/ImageAJP.cs)
- [arc_unpacker, `ajp_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/alice_soft/ajp_image_decoder.cc)
- [Crass, `System4.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/System4/System4.cpp)
