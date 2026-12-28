---
id: ikura-gdl-ggd
name: "Ikura GDL GGD picture"
also_known_as: ["GGD", "DRG", "DGD"]
kinds: ["raster"]
extensions: ["ggd", "drg", "dgd"]
mime_types: []
platforms: ["Windows"]
developers: ["D.O."]
first_released: "<=2007"
date_basis: "sourced limit: the date of the oldest program that has it"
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

# Ikura GDL GGD picture

Packed pictures from IKURA GDL, a Windows engine for Japanese visual novels that was mostly used by the maker D.O. GARbro calls the system "Digital Romance System". There is a kind for true colour and one with a palette; the author of ViLE found the second in use as a map of the places that can be clicked.

## How to recognise it

The first four bytes are a word with every bit inverted:

| Word | Bytes in the file | Kind |
|---|---|---|
| `FULL` | B9 AA B3 B3 | 24 bits per pixel |
| `TRUE` | AB AD AA BA | 24 bits per pixel |
| `HIGH` | B7 B6 B8 B7 | 16 bits per pixel |
| `256G` | CD CA C9 B8 | 256 colours |

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows all kinds and writes `FULL` |
| [IkuraDroid](https://github.com/VienDesuPorting/ikuradroid) | plays games of the engine on Android with the code of ViLE; shows `FULL` and `256G` |
| [Crass](https://github.com/shangjiaxuan/Crass-source) | unpacks archives and turns `FULL` and `256G` into BMP |
| [reikura-gdl](https://github.com/ixionide/reikura-gdl) | a rebuild of the engine; shows `FULL` and `256G` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageDRG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Ikura/ImageDRG.cs): all kinds
- [ViLE, `cikura.cpp`](https://github.com/VienDesuPorting/ikuradroid/blob/aadc29bfcd84f6291e8efd69a5a72fa7e14528dd/app/src/main/jni/vile/res/converters/cikura.cpp): the 24-bit and the 256-colour kind
- [Crass, `IkuraGDL.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/IkuraGDL/IkuraGDL.cpp): `FULL` and `256G`; dated November 2007
- [reikura-gdl, `ggd.rs`](https://github.com/ixionide/reikura-gdl/blob/0a7562363659851e558a4e757dacdb488f1ded58/reikura_gdl/src/format/ggd.rs): `FULL` and `256G`; `HIGH` is still to be done there

## Samples

None recorded yet.

## Original software

Not found: archive.org was searched for games made with IKURA GDL, by the titles that GARbro and ikuradroid name. No game with this format is linked yet.

## Related formats

- [Ikura GDL GGA picture](../i/ikura-gdl-gga.md), [Ikura GDL GGP picture](../i/ikura-gdl-ggp.md), [Ikura GDL YGP picture](../i/ikura-gdl-ygp.md): later picture formats of the engine
- [Ikura GDL GAN animation](../i/ikura-gdl-gan-animation.md)

## Technical specification

All numbers have the low byte first.

**`FULL`, `TRUE` and `HIGH`.** Width and height follow the word, two bytes each. The packed pixels start at 8, top row first. With 24 bits a pixel is blue, green, red; with 16 bits it has 5 bits for red, 6 for green and 5 for blue. The packing works in steps of three bytes, which is one pixel with 24 bits:

| Code | Then follow | Meaning |
|---|---|---|
| 0 | count | repeat the last three bytes |
| 1 | count, distance | copy from so many steps back (1 is the step just before) |
| 2 | count, distance in 2 bytes | the same |
| 3 | distance | copy one step |
| 4 | distance in 2 bytes | the same |
| 5 to 255 | (code - 4) × 3 bytes | plain bytes |

In reikura-gdl the code 255 ends the picture.

**`256G`.**

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `256G`, inverted |
| 0x04 | 40 | the header of a [BMP](../b/bmp.md) file (`BITMAPINFOHEADER`): its own size, width, height, planes, bits per pixel, packing, size of the pixels and four more fields |
| 0x2C | 1,024 | palette: 256 colours of blue, green, red and an unused byte |
| 0x42C | 4 | unpacked size (Crass) |
| 0x430 | | packed pixels |

A pixel is the number of its colour. Rows are filled up to a multiple of four bytes in GARbro.

LZSS uses a window of 4,096 bytes, filled with zeroes, with writing started at 0xFEE. A flag byte, read from the lowest bit, says for eight items whether each is a plain byte (1) or a copy (0). A copy is two bytes: the low 8 bits of the place in the window, then the high 4 bits of the place (upper half) and the length less 3 (lower half).

## Open questions and notes

- GARbro counts with rows filled up to a multiple of four bytes for 24 bits too. ViLE and reikura-gdl don't. It makes a difference only when the width isn't a multiple of four.
- reikura-gdl reads the palette with three bytes for a colour, GARbro and ViLE with four.
- In a BMP header a negative height means that the top row comes first. GARbro notices the sign of the height in `256G` files, but doesn't act on it.

## Sources

- [GARbro, `ImageDRG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Ikura/ImageDRG.cs)
- [ViLE, `cikura.cpp`](https://github.com/VienDesuPorting/ikuradroid/blob/aadc29bfcd84f6291e8efd69a5a72fa7e14528dd/app/src/main/jni/vile/res/converters/cikura.cpp)
- [Crass, `IkuraGDL.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/IkuraGDL/IkuraGDL.cpp)
- [reikura-gdl, `ggd.rs`](https://github.com/ixionide/reikura-gdl/blob/0a7562363659851e558a4e757dacdb488f1ded58/reikura_gdl/src/format/ggd.rs)
