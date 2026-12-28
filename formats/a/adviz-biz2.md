---
id: adviz-biz2
name: "ADVIZ BIZ2 picture"
also_known_as: ["BIZ/2", "ANM"]
kinds: ["raster", "animation"]
extensions: ["biz", "anm"]
mime_types: []
platforms: ["Windows"]
developers: ["ADVIZ"]
first_released: "<=2000"
date_basis: "sourced limit: the year of the game"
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

# ADVIZ BIZ2 picture

A picture in full colour of the visual novel engine ADVIZ, packed with LZSS. A file can hold one picture, a picture with its mask, or the frames of an animation.

## How to recognise it

The file starts with `BIZ2`.

## Versions and variants

| Ending | Content |
|---|---|
| `.biz` | one picture, sometimes with a second one of the same size as the mask |
| `.anm` | any number of frames of the same size |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the first picture, with the second one as its opacity |
| [VisualNoveltools](https://github.com/yy487/VisualNoveltools/blob/d5df8524610d11c08ee8f5c4aa42a7e8772d8fd9/Adviz/%E5%80%BE%E5%9F%8E/src/anm.rs) | turns the frames of an `.anm` file into PNG and packs them again |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageBIZ2.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Adviz/ImageBIZ2.cs): picture and mask
- [VisualNoveltools, `anm.rs`](https://github.com/yy487/VisualNoveltools/blob/d5df8524610d11c08ee8f5c4aa42a7e8772d8fd9/Adviz/%E5%80%BE%E5%9F%8E/src/anm.rs): animations; reads and writes them

## Samples

None recorded yet.

## Original software

- [Rare Vintage Windows Eroge Collection](https://archive.org/details/eroge94-02), games for adults, for Windows, among them some by Ange, the maker of Nyuunyuu: COIN (1996), CARD (1997), Tenohira no Yuki (1999) and Eternity (2001)

Whether these games use the engine was not checked. Nyuunyuu itself was not found on archive.org in December 2026. The address of the maker's site was not found.

## Related formats

- [ADVIZ BIZ picture](../a/adviz-biz.md): the older format with 256 colours
- [ADVIZ GIZ picture](../a/adviz-giz.md): the format with 16 colours

## Technical specification

All numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `BIZ2` |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | | packed data |

LZSS uses a window of 4,096 bytes, filled with zeroes, with writing started at 0xFEE. A flag byte, read from the lowest bit, says for eight items whether each is a plain byte (1) or a copy (0). A copy is two bytes: the low 8 bits of the place in the window, then the high 4 bits of the place (upper half) and the length less 3 (lower half).

The unpacked data are pictures of width × height × 3 bytes, one after another: blue, green, red, the bottom row first, without padding. The number of pictures isn't stored. It follows from the unpacked length. If a second picture is a mask, it is grey, with the same value in all three bytes.

## Open questions and notes

- Nothing in the file says if the second picture is a mask or a frame. GARbro always takes it as a mask; the ending `.anm` shows an animation.
- The year is that of the oldest game named in the source of GARbro.

## Sources

- [GARbro, `ImageBIZ2.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Adviz/ImageBIZ2.cs)
- [VisualNoveltools, `anm.rs`](https://github.com/yy487/VisualNoveltools/blob/d5df8524610d11c08ee8f5c4aa42a7e8772d8fd9/Adviz/%E5%80%BE%E5%9F%8E/src/anm.rs)
