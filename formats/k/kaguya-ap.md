---
id: kaguya-ap
name: "KaGuYa AP picture"
also_known_as: ["AO", "AP-0", "AP-2", "AP-3"]
kinds: ["raster"]
extensions: ["bg_", "cg_", "cgw", "sp_", "aps", "alp", "prs"]
mime_types: []
platforms: ["Windows"]
developers: ["Atelier Kaguya"]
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
needs: ["date", "samples", "documentation", "original software"]
---

# KaGuYa AP picture

The unpacked pictures of KaGuYa, the engine of the Japanese maker Atelier Kaguya. There are five headers. All of them are followed by plain pixels, the bottom row first.

## How to recognise it

The file starts with `AP` or `AO`. If a `-` and one of the digits 0, 2 or 3 follow, it is one of the later kinds. The endings don't say much: `bg_`, `cg_`, `cgw` and `sp_` are used for `AP` files, `sp_` for `AO`, `alp` for the kinds with a digit.

## Versions and variants

| Start | Pixels |
|---|---|
| `AP` | four bytes each |
| `AO` | four bytes each, with a place on the screen |
| `AP-0` | 8-bit grey, used as a mask |
| `AP-2` | four bytes each, with a place on the screen |
| `AP-3` | 8, 24 or 32 bits, with a place on the screen |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows all five and writes `AP` |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | turns all five into PNG; for `AP-3` only 24 bits per pixel |
| [Crass](https://github.com/shangjiaxuan/Crass-source) | turns `AP`, `AP-0` and `AP-2` into BMP |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageAP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Kaguya/ImageAP.cs) and [`ImageAO.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Kaguya/ImageAO.cs)
- [arc_unpacker, `ap3_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/kaguya/ap3_image_decoder.cc) and the files next to it, one for each kind
- [Crass, `KaGuYa.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/KaGuYa/KaGuYa.cpp): dated January 2008, names Atelier Kaguya as the maker

## Samples

None recorded yet.

## Original software

Not found: archive.org was searched for Dungeon Crusaderz, Magical Witch Academy and other games by Atelier Kaguya. No game with this format is linked yet. The web archive has no program from the maker's site, at-kaguya.com.

## Related formats

- [KaGuYa APS picture parts](../k/kaguya-aps.md): a list of picture parts with one of these pictures inside
- [KaGuYa animation (ANM and PLT)](../k/kaguya-anm.md): the animations of the same engine

## Technical specification

Numbers have the low byte first. Pixels with four bytes are blue, green, red, alpha; with three bytes blue, green, red. The bottom row comes first and rows aren't filled up.

`AP` and `AO`:

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 2 | `AP` or `AO` |
| 0x02 | 4 | width |
| 0x06 | 4 | height |
| 0x0A | 2 | bits per pixel, 24 or 32; there are four bytes per pixel in both cases |
| 0x0C | 8 | only in `AO`: x and y on the screen |

The pixels of `AP` start at 0x0C, those of `AO` at 0x14.

`AP-0`:

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `AP-0` |
| 0x04 | 4 | width |
| 0x08 | 4 | height |
| 0x0C | | one byte per pixel |

`AP-2` and `AP-3`:

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `AP-2` or `AP-3` |
| 0x04 | 4 | x on the screen, signed |
| 0x08 | 4 | y, signed |
| 0x0C | 4 | width |
| 0x10 | 4 | height |
| 0x14 | 4 | in `AP-3` the bits per pixel; in `AP-2` see the notes |
| 0x18 | | pixels |

## Open questions and notes

- **The number at 0x14 of `AP-2`:** Crass calls it the size of the header. GARbro and arc_unpacker don't use it.
- **A mask without a signature:** arc_unpacker also reads masks of this engine that have only the width and the height (4 bytes each) in front of 8-bit grey pixels, with the top row first.
- **BMR:** arc_unpacker and Crass know a packed wrapper starting `BMR`. It can hold any file, so it isn't described here.

## Sources

- [GARbro, `ImageAP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Kaguya/ImageAP.cs)
- [`ImageAO.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Kaguya/ImageAO.cs)
- [arc_unpacker, `ap3_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/kaguya/ap3_image_decoder.cc)
- [Crass, `KaGuYa.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/KaGuYa/KaGuYa.cpp)
