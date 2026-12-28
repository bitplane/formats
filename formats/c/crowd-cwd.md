---
id: crowd-cwd
name: "Crowd CWD and CWL picture"
also_known_as: ["CWD", "CWL"]
kinds: ["raster"]
extensions: ["cwd", "cwl"]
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

# Crowd CWD and CWL picture

Pictures with 15-bit colour from Windows visual novels by the Japanese maker Crowd. A CWD file holds plain pixels; a CWL file is a CWD file packed with Microsoft's old `COMPRESS` format.

## How to recognise it

A CWD file starts with the text `cwd format  - version 1.00 -`. A CWL file starts with `SZDD`, as every file packed that way; the unpacked data start with the text.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows both |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | turns both into PNG |
| [arc_conv](https://github.com/amayra/arc_conv) | converts both |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageCWL.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Crowd/ImageCWL.cs)
- [arc_unpacker, `cwd_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/crowd/cwd_image_decoder.cc) and [`cwl_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/crowd/cwl_image_decoder.cc)
- [arc_conv, `conv_zbm.asm`](https://github.com/amayra/arc_conv/blob/d620a97eda557e74f3ae50cc39826da2e23fd9fe/arc_conv/conv_zbm.asm): a reader for `.cwd`, `.cwl`, `.cwp` and `.zbm`, in assembly language

## Samples

None recorded yet.

## Original software

- [X-Change](https://archive.org/details/Nova_XChange-Alt_USA), the American edition of a game by Crowd, for Windows
- [X-Change 1 and 2](https://archive.org/details/Nova_X-Change1-2Set_USA), the American set on DVD
- [Brave Soul](https://archive.org/details/brave-soul), Crowd, 2001, in a later edition of 2002. Changed copy: its description says that it was patched to run on later versions of Windows and without installation; no unchanged copy was found

None of them was opened for this page, so whether they hold pictures of this kind is not known. [GARbro's list](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/docs/supported.html) names X-Change and X-Change 2 for the archives of this maker.

## Related formats

- [Crowd CRZ picture](../c/crowd-crz.md): another 15-bit format of the maker
- [Crowd ZBM picture](../c/crowd-zbm.md) and [Crowd CWP picture](../c/crowd-cwp.md): other pictures by the same maker

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 28 | the text `cwd format  - version 1.00 -` |
| 0x1C | 16 | meaning not known |
| 0x2C | 4 | width, less *k* |
| 0x30 | 4 | height, less *k* |
| 0x34 | 1 | a number; *k* is this plus 0x259A |
| 0x38 | | pixels, top row first |

Numbers are little-endian. A pixel is two bytes: from the top one unused bit, then 5 bits each for red, green and blue.

**CWL.** The unpacked size is a 32-bit number at 10, and the packed data start at 14. LZSS uses a window of 4,096 bytes, filled with spaces (20 hex), with writing started at 0xFF0. A flag byte, read from the lowest bit, says for eight items whether each is a plain byte (1) or a copy (0). A copy is two bytes: the low 8 bits of the place in the window, then the high 4 bits of the place (upper half) and the length less 3 (lower half).

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageCWL.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Crowd/ImageCWL.cs)
- [arc_unpacker, `cwd_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/crowd/cwd_image_decoder.cc)
- [`cwl_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/crowd/cwl_image_decoder.cc)
- [arc_conv, `conv_zbm.asm`](https://github.com/amayra/arc_conv/blob/d620a97eda557e74f3ae50cc39826da2e23fd9fe/arc_conv/conv_zbm.asm)
