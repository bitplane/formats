---
id: ikura-gdl-ggp
name: "Ikura GDL GGP picture"
also_known_as: ["GGP", "GGPFAIKE", "GemCom Graphic"]
kinds: ["raster"]
extensions: ["ggp", "gg"]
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

# Ikura GDL GGP picture

A [PNG](../p/png.md) picture in a light wrapper that scrambles it, from IKURA GDL, a Windows engine for Japanese visual novels that was mostly used by the maker D.O.

## How to recognise it

The file starts with `GGPFAIKE`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |
| [Crass](https://github.com/shangjiaxuan/Crass-source) | takes the PNG file out |
| [engine_ikura](https://github.com/mnakamura1337/engine_ikura) | has a description of the format for Kaitai Struct, for a tool that takes the PNG file out |
| [IkuraDroid](https://github.com/VienDesuPorting/ikuradroid) | plays games of the engine on Android with the code of ViLE and shows these pictures |
| [reikura-gdl](https://github.com/ixionide/reikura-gdl) | a rebuild of the engine |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [engine_ikura, `ikura_ggp.ksy`](https://github.com/mnakamura1337/engine_ikura/blob/17feacdcb2b20f47e155ad6df6b70cd9bc867550/ikura_ggp.ksy): the header in the language of Kaitai Struct
- [GARbro, `ImageGGP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Ikura/ImageGGP.cs)
- [Crass, `IkuraGDL.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/IkuraGDL/IkuraGDL.cpp): dated November 2007
- [reikura-gdl, `ggp.rs`](https://github.com/ixionide/reikura-gdl/blob/0a7562363659851e558a4e757dacdb488f1ded58/reikura_gdl/src/format/ggp.rs)
- [ViLE, `cikura.cpp`](https://github.com/VienDesuPorting/ikuradroid/blob/aadc29bfcd84f6291e8efd69a5a72fa7e14528dd/app/src/main/jni/vile/res/converters/cikura.cpp)

## Samples

None recorded yet.

## Original software

Not found: archive.org was searched for games made with IKURA GDL, by the titles that GARbro and ikuradroid name. No game with this format is linked yet.

## Related formats

- [Ikura GDL GGA picture](../i/ikura-gdl-gga.md), [Ikura GDL GGD picture](../i/ikura-gdl-ggd.md): other pictures of the engine

## Technical specification

All numbers have four bytes, low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 8 | `GGPFAIKE` |
| 0x08 | 4 | bits per pixel (engine_ikura) |
| 0x0C | 8 | key |
| 0x14 | 4 | place of the PNG file |
| 0x18 | 4 | size of the PNG file |
| 0x1C | 4 | place of a table of regions |
| 0x20 | 4 | size of the table |

Byte n of the PNG file is XORed with byte n mod 8 of the key and with the same byte of `GGPFAIKE`. So everything needed is in the file.

ViLE looks for the PNG file behind the table, at 36 plus the size of the table, and not at the place in the header. The layout of the table isn't described.

## Open questions and notes

None recorded yet.

## Sources

- [engine_ikura, `ikura_ggp.ksy`](https://github.com/mnakamura1337/engine_ikura/blob/17feacdcb2b20f47e155ad6df6b70cd9bc867550/ikura_ggp.ksy)
- [GARbro, `ImageGGP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Ikura/ImageGGP.cs)
- [Crass, `IkuraGDL.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/IkuraGDL/IkuraGDL.cpp)
- [reikura-gdl, `ggp.rs`](https://github.com/ixionide/reikura-gdl/blob/0a7562363659851e558a4e757dacdb488f1ded58/reikura_gdl/src/format/ggp.rs)
- [ViLE, `cikura.cpp`](https://github.com/VienDesuPorting/ikuradroid/blob/aadc29bfcd84f6291e8efd69a5a72fa7e14528dd/app/src/main/jni/vile/res/converters/cikura.cpp)
