---
id: ikura-gdl-gga
name: "Ikura GDL GGA picture"
also_known_as: ["GGA", "GG0", "GG1", "GG2", "GG3"]
kinds: ["raster"]
extensions: ["gg0", "gg1", "gg2", "gg3"]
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

# Ikura GDL GGA picture

Packed pictures with 32 bits per pixel from IKURA GDL, a Windows engine for Japanese visual novels that was mostly used by the maker D.O. One file can hold several parts, with a table of them.

## How to recognise it

The file starts with `GGA00000`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |
| [Crass](https://github.com/shangjiaxuan/Crass-source) | unpacks archives and turns the picture into a BMP |
| [IkuraDroid](https://github.com/VienDesuPorting/ikuradroid) | plays games of the engine on Android with the code of ViLE and shows these pictures |
| [reikura-gdl](https://github.com/ixionide/reikura-gdl) | a rebuild of the engine |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageDRG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Ikura/ImageDRG.cs), class `Gga0Format`
- [Crass, `IkuraGDL.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/IkuraGDL/IkuraGDL.cpp): with notes on the flags and the table of parts; dated November 2007
- [reikura-gdl, `gga.rs`](https://github.com/ixionide/reikura-gdl/blob/0a7562363659851e558a4e757dacdb488f1ded58/reikura_gdl/src/format/gga.rs)
- [ViLE, `cikura.cpp`](https://github.com/VienDesuPorting/ikuradroid/blob/aadc29bfcd84f6291e8efd69a5a72fa7e14528dd/app/src/main/jni/vile/res/converters/cikura.cpp)

## Samples

None recorded yet.

## Original software

Not found: archive.org was searched for games made with IKURA GDL, by the titles that GARbro and ikuradroid name. No game with this format is linked yet.

## Related formats

- [Ikura GDL GGD picture](../i/ikura-gdl-ggd.md): the older format; its packing is much the same
- [D.O. GGS and GGA pictures](../d/d-o-ggs.md): other files that have the ending `.gga`

## Technical specification

All numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 8 | `GGA00000` |
| 0x08 | 2 | width |
| 0x0A | 2 | height |
| 0x0C | 2 | 0 |
| 0x0E | 1 | bits per pixel: 32 |
| 0x0F | 1 | flags: bit 0 = alpha, bit 4 = always set, bit 5 = has a table of parts |
| 0x10 | 4 | place of the pixels |
| 0x14 | 4 | packed size |
| 0x18 | 4 | place of the table of parts |
| 0x1C | 4 | size of the table; 12 bytes for each part |
| 0x20 | 16 | 0 |

The fields from 0x18, and the meaning of bits 4 and 5, are from Crass. The layout of the 12 bytes isn't given.

A pixel has four bytes: blue, green, red, alpha, top row first. If bit 0 of the flags isn't set, the alpha byte means nothing. The packing works in whole pixels:

| Code | Then follow | Meaning |
|---|---|---|
| 0 | count | repeat the last pixel |
| 1 | count in 2 bytes | the same |
| 2 | distance | copy one pixel from so many back (1 is the pixel just before) |
| 3 | distance in 2 bytes | the same |
| 4 | distance, count | copy a run |
| 5 | distance, count in 2 bytes | the same |
| 6 | distance in 2 bytes, count | the same |
| 7 | distance in 2 bytes, count in 2 bytes | the same |
| 8 | | repeat the last pixel once |
| 9 | | copy the pixel above |
| 10 | | copy the pixel above, one to the left |
| 11 | | copy the pixel above, one to the right |
| 12 to 255 | (code - 11) × 4 bytes | plain pixels |

## Open questions and notes

None recorded yet.

## Sources

- [GARbro, `ImageDRG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Ikura/ImageDRG.cs)
- [Crass, `IkuraGDL.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/IkuraGDL/IkuraGDL.cpp)
- [reikura-gdl, `gga.rs`](https://github.com/ixionide/reikura-gdl/blob/0a7562363659851e558a4e757dacdb488f1ded58/reikura_gdl/src/format/gga.rs)
- [ViLE, `cikura.cpp`](https://github.com/VienDesuPorting/ikuradroid/blob/aadc29bfcd84f6291e8efd69a5a72fa7e14528dd/app/src/main/jni/vile/res/converters/cikura.cpp)
