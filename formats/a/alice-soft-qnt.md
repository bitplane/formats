---
id: alice-soft-qnt
name: "Alice Soft QNT"
also_known_as: ["QNT"]
kinds: ["raster"]
extensions: ["qnt"]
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

# Alice Soft QNT

A full-colour picture with an optional mask, from games by Alice Soft. It was used by the later System 3 games and by System 4. The pixels are stored as differences and packed with zlib.

## How to recognise it

Starts with `QNT` and a zero byte.

## Versions and variants

| Version | Header |
|---|---|
| 0 | 48 bytes, no field for its size |
| 1, 2 | the size of the header is at offset 8 and all later fields move by 4 |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |
| [alice-tools](https://github.com/nunuhara/alice-tools) | reads and writes it with the library libsys4 |
| [xsystem35-sdl2](https://github.com/kichikuou/xsystem35-sdl2) | shows it while a game runs |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | turns version 2 into PNG |
| [Crass](https://github.com/shangjiaxuan/Crass-source) | unpacks archives and turns the picture into a BMP |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [libsys4, `qnt.c`](https://github.com/nunuhara/libsys4/blob/5fdced55735778bb5d5856041930dbbc70daba2d/src/qnt.c): reads and writes; it notes that another tool, ALDExplorer, pads the mask only to an even width
- [GARbro, `ImageQNT.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/AliceSoft/ImageQNT.cs)
- [arc_unpacker, `qnt_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/alice_soft/qnt_image_decoder.cc)
- [Crass, `System4.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/System4/System4.cpp): the header fields, with names for more of them

## Samples

- [Two test pictures](https://github.com/kichikuou/xsystem35-sdl2/tree/0656592803a474417142222df895ee4c093d9685/src/testdata) in xsystem35-sdl2: odd size, and one pixel wide

## Original software

- [DALK Gaiden](https://archive.org/details/dalk-gaiden_202606), Alice Soft, 2002, for Windows, with the program `System40.exe`
- [Rance VI](https://archive.org/details/Rance_VI_Zeth_Houkai_Japan), the Japanese discs, for Windows
- Which kinds of picture these games hold was not checked

None of them was opened for this page.

## Related formats

- [Alice Soft PMS](alice-soft-pms.md) and [VSP](alice-soft-vsp.md): the older formats
- [Alice Soft DCF](alice-soft-dcf.md): has a QNT inside
- [Alice Soft AJP](alice-soft-ajp.md)

## Technical specification

Little-endian, 4 bytes each.

| Version 0 | Versions 1, 2 | Meaning |
|---|---|---|
| 0 | 0 | `QNT` and a zero |
| 4 | 4 | version |
| - | 8 | size of the header |
| 8 | 12 | x, where to draw it |
| 12 | 16 | y |
| 16 | 20 | width |
| 20 | 24 | height |
| 24 | 28 | bits a pixel, 24 |
| 28 | 32 | reserved |
| 32 | 36 | packed size of the colours; 0 if there are none |
| 36 | 40 | packed size of the mask; 0 if there is none |

After the header come two zlib streams: the colours, then the mask.

**Colours:** all of blue, then green, then red. Width and height are rounded up to even numbers. Each colour is a row of blocks of 2 x 2 pixels, left to right and top to bottom, in the order upper left, lower left, upper right, lower right. Bytes that lie outside the picture are skipped.

**Mask:** one byte a pixel, row by row; a row with an odd width has one more byte. 255 is solid.

**Differences:** the same for the colours and the mask. The first byte is itself. In the top row, a byte is the one to the left minus the stored number. In the left column it is the one above minus the stored number. Everywhere else it is the average of the one to the left and the one above, rounded down, minus the stored number.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [libsys4, `qnt.c`](https://github.com/nunuhara/libsys4/blob/5fdced55735778bb5d5856041930dbbc70daba2d/src/qnt.c)
- [GARbro, `ImageQNT.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/AliceSoft/ImageQNT.cs)
- [arc_unpacker, `qnt_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/alice_soft/qnt_image_decoder.cc)
- [Crass, `System4.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/System4/System4.cpp)
