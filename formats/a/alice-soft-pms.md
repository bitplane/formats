---
id: alice-soft-pms
name: "Alice Soft PMS"
also_known_as: ["PMS", "PMS8", "PMS16"]
kinds: ["raster"]
extensions: ["pms"]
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
needs: ["date", "samples"]
---

# Alice Soft PMS

A picture with 256 colours or 16 bits a pixel, from games by Alice Soft with the System 3 engine. The 16-bit kind can have a mask. A simpler kind without a signature came with System 2.

## How to recognise it

`PM`, then `01 00` or `02 00`. The older kind has no signature; it starts with four numbers of 2 bytes for the edges of the picture, and the byte at offset 8 isn't 0.

## Versions and variants

| Kind | What differs |
|---|---|
| 8 bits | palette at the end |
| 16 bits | 5, 6 and 5 bits for red, green and blue; optional mask |
| older kind | header of 32 bytes without a signature, palette directly after it; from System 2 and early System 3 games. Called PMS in system3-sdl2, and read as a kind of [VSP](alice-soft-vsp.md) by arc_unpacker |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the kinds with a signature |
| [xsystem35-sdl2](https://github.com/kichikuou/xsystem35-sdl2) | shows them while a game runs |
| [system3-sdl2](https://github.com/kichikuou/system3-sdl2) | shows the older kind while a game runs |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | turns all kinds into PNG |
| [Crass](https://github.com/shangjiaxuan/Crass-source) | unpacks archives and turns the picture into a BMP |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [xsystem35-sdl2, `pms.h`](https://github.com/kichikuou/xsystem35-sdl2/blob/0656592803a474417142222df895ee4c093d9685/src/pms.h) and [`pms.c`](https://github.com/kichikuou/xsystem35-sdl2/blob/0656592803a474417142222df895ee4c093d9685/src/pms.c): from an open rebuild of the engine; names all fields of the header
- [system3-sdl2, `ags_pms.cpp`](https://github.com/kichikuou/system3-sdl2/blob/2a2c6f836709345894d16ae1cca1caa0460de9e0/src/sys/ags_pms.cpp): the older kind
- [GARbro, `ImagePMS.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/AliceSoft/ImagePMS.cs)
- [arc_unpacker, `pms_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/alice_soft/pms_image_decoder.cc)
- [Crass, `System4.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/System4/System4.cpp): the header fields
- [haniwa.technology: PMS with 256 colours](https://haniwa.technology/tech/pms8.html): header, and commented code for the packing

## Samples

None recorded yet.

## Original software

- [Oudou Yuusha](https://archive.org/details/oudou-yuusha-jp-19980402-win), Alice Soft, 1998, for Windows
- [Rance 4.1](https://archive.org/details/rance4.1), 1995, disks for the PC-98
- Which kinds of picture these games hold was not checked

None of them was opened for this page.

## Related formats

- [Alice Soft VSP](alice-soft-vsp.md): the format for 16 colours
- [Alice Soft QNT](alice-soft-qnt.md): the later format in full colour
- [Alice Soft AJP](alice-soft-ajp.md): can have a PMS picture as its mask

## Technical specification

Little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | `PM` |
| 2 | 2 | version, 1 or 2 |
| 4 | 2 | size of the header |
| 6 | 1 | bits a pixel, 8 or 16 |
| 7 | 1 | bits a pixel of the mask, if there is one |
| 8 | 1 | sprite flag, perhaps not used |
| 10 | 2 | which palette groups count |
| 16 | 4 | x, where to draw it |
| 20 | 4 | y |
| 24 | 4 | width |
| 28 | 4 | height |
| 32 | 4 | where the pixels start |
| 36 | 4 | where the palette starts (8 bits) or the mask (16 bits, 0 for none) |
| 40 | 4 | where a comment starts |

The palette has 256 entries of 3 bytes: red, green, blue. The top row comes first.

**Packing with 8 bits** (also used for the mask)

| Byte | Meaning |
|---|---|
| `00` to `F7` | one pixel |
| `F8` to `FB` | the next byte is one pixel |
| `FC` n a b | the pair a, b, n + 3 times |
| `FD` n a | a, n + 4 times |
| `FE` n | copy n + 3 pixels from two rows up |
| `FF` n | copy n + 3 pixels from the row above |

**Packing with 16 bits**

| Byte | Meaning |
|---|---|
| `00` to `F7` | low byte of a pixel; the high byte follows |
| `F8` | a pixel follows in 2 bytes |
| `F9` n a, then n + 1 bytes | n + 1 pixels with common high bits. a gives the top 3 bits of red, the top 2 of green and the top 3 of blue; each byte adds the lower 2, 4 and 2 bits |
| `FA` | copy the pixel in the row above that is one further to the right |
| `FB` | copy the pixel in the row above that is one further to the left |
| `FC` n p q | the pair of pixels p, q, n + 2 times |
| `FD` n p | p, n + 3 times |
| `FE` n | copy n + 2 pixels from two rows up |
| `FF` n | copy n + 2 pixels from the row above |

**Older kind:** left, top, right and lower edge, 2 bytes each; both right and lower edge belong to the picture, so add 1 for the size. The mark for the palette groups is at 10, the palette at 32, and the pixels at 800, packed with 8 bits as above.

## Open questions and notes

- **Palette order:** arc_unpacker reads blue, green, red in version 2. GARbro and xsystem35-sdl2 read red, green, blue in both versions.
- **Palette groups:** each of the 16 bits stands for 16 colours. A comment in `pms.h` says a set bit means that the group is used; system3-sdl2 takes the groups whose bit is not set.
- **Size of the older kind:** arc_unpacker doesn't add 1, and rounds the width up to a multiple of 8.

## Sources

- Date: no source
- [xsystem35-sdl2, `pms.h`](https://github.com/kichikuou/xsystem35-sdl2/blob/0656592803a474417142222df895ee4c093d9685/src/pms.h)
- [`pms.c`](https://github.com/kichikuou/xsystem35-sdl2/blob/0656592803a474417142222df895ee4c093d9685/src/pms.c)
- [system3-sdl2, `ags_pms.cpp`](https://github.com/kichikuou/system3-sdl2/blob/2a2c6f836709345894d16ae1cca1caa0460de9e0/src/sys/ags_pms.cpp)
- [GARbro, `ImagePMS.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/AliceSoft/ImagePMS.cs)
- [arc_unpacker, `pms_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/alice_soft/pms_image_decoder.cc)
- [Crass, `System4.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/System4/System4.cpp)
- [haniwa.technology: PMS with 256 colours](https://haniwa.technology/tech/pms8.html)
