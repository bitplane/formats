---
id: crowd-zbm
name: "Crowd ZBM picture"
also_known_as: ["ZBM"]
kinds: ["raster"]
extensions: ["zbm"]
mime_types: []
platforms: ["Windows"]
developers: ["Crowd"]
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

# Crowd ZBM picture

A Windows bitmap from visual novels by the Japanese maker Crowd, packed with Microsoft's old `COMPRESS` format. The start of the bitmap is changed so that nobody sees at once what it is.

## How to recognise it

Starts with `SZDD`, as every file packed that way. The unpacked data start with BD B2 (hex), which is `BM` with every bit turned round.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | turns the picture into PNG |
| [arc_conv](https://github.com/amayra/arc_conv) | converts the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageZBM.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Crowd/ImageZBM.cs)
- [arc_unpacker, `zbm_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/crowd/zbm_image_decoder.cc)
- [arc_conv, `conv_zbm.asm`](https://github.com/amayra/arc_conv/blob/d620a97eda557e74f3ae50cc39826da2e23fd9fe/arc_conv/conv_zbm.asm)

## Samples

None recorded yet.

## Original software

- [X-Change](https://archive.org/details/Nova_XChange-Alt_USA), the American edition of a game by Crowd, for Windows
- [X-Change 1 and 2](https://archive.org/details/Nova_X-Change1-2Set_USA), the American set on DVD
- [Brave Soul](https://archive.org/details/brave-soul), Crowd, 2001, in a later edition of 2002. Changed copy: its description says that it was patched to run on later versions of Windows and without installation; no unchanged copy was found

None of them was opened for this page, so whether they hold pictures of this kind is not known. [GARbro's list](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/docs/supported.html) names X-Change and X-Change 2 for the archives of this maker.

## Related formats

- [BlueGale ZBM](../b/bluegale-zbm.md): another format with the same ending
- [Crowd CWD and CWL picture](../c/crowd-cwd.md) and [Crowd CWP picture](../c/crowd-cwp.md): other pictures by the same maker
- [BMP](../b/bmp.md): what is inside

## Technical specification

The unpacked size is a 32-bit little-endian number at 10, and the packed data start at 14. After unpacking, turn every bit of the first 100 bytes round (XOR with FF). The result is a Windows bitmap.

LZSS uses a window of 4,096 bytes, filled with spaces (20 hex), with writing started at 0xFF0. A flag byte, read from the lowest bit, says for eight items whether each is a plain byte (1) or a copy (0). A copy is two bytes: the low 8 bits of the place in the window, then the high 4 bits of the place (upper half) and the length less 3 (lower half).

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageZBM.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Crowd/ImageZBM.cs)
- [arc_unpacker, `zbm_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/crowd/zbm_image_decoder.cc)
- [arc_conv, `conv_zbm.asm`](https://github.com/amayra/arc_conv/blob/d620a97eda557e74f3ae50cc39826da2e23fd9fe/arc_conv/conv_zbm.asm)
