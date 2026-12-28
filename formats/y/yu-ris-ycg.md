---
id: yu-ris-ycg
name: "YU-RIS YCG picture"
also_known_as: []
kinds: ["raster"]
extensions: ["ycg", "png"]
mime_types: []
platforms: ["Windows"]
developers: []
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

# YU-RIS YCG picture

A 32-bit picture for the Japanese visual novel engine YU-RIS, packed as two zlib streams. In the archives these pictures often carry the ending `.png`.

## How to recognise it

The file starts with `YCG` and a zero byte.

## Versions and variants

| Method | Pixels |
|---|---|
| 0 | plain |
| 1 | two zlib streams |
| 2 | a packing that GARbro notes as YSSnp and doesn't read |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows method 1 |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | turns method 1 into PNG |
| [yuris-kernel](https://github.com/NotFaceGUI/yuris-kernel/blob/c7bac2ef231fdec8e0d2b7bdab0431a046457832/crates/yu-format/src/ycg.rs) | a rebuilt engine that reads methods 0 and 1 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [yuris-kernel, `ycg.rs`](https://github.com/NotFaceGUI/yuris-kernel/blob/c7bac2ef231fdec8e0d2b7bdab0431a046457832/crates/yu-format/src/ycg.rs): the header field by field in Chinese, taken from version 0.479 of the engine and checked with files
- [GARbro, `ImageYCG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/YuRis/ImageYCG.cs)
- [arc_unpacker, `ycg_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/yuris/ycg_image_decoder.cc)

## Samples

None recorded yet.

## Original software

- [YU-RIS, all current downloads](https://yu-ris.net/download/index.html): on the maker's page, with version 0.495 and older ones down to 0.292 of May 2010
- [YU-RIS 0.458](https://archive.org/details/yuris-sdk-0458-010-lzh): 24 January 2012
- [YU-RIS 0.460](https://archive.org/details/yuris-sdk-0460-012-lzh): 12 February 2012

None of them was opened for this page.

## Related formats

- [YU-RIS YDG picture](../y/yu-ris-ydg.md): the picture of later versions of the engine

## Technical specification

All numbers have 4 bytes, the low byte first.

| Offset | Meaning |
|---|---|
| 0x00 | `YCG` 00 |
| 0x04 | width |
| 0x08 | height |
| 0x0C | bits per pixel: 32 |
| 0x10 | method |
| 0x14 | not used by the engine; 2 in the files seen |
| 0x18 | not used by the engine; 0 in the files seen |
| 0x1C | not used by the engine |
| 0x20 | length of the first part after unpacking |
| 0x24 | packed length of the first part |
| 0x28 | rows in the first part |
| 0x2C | number of the last row of the second part |
| 0x30 | length of the second part after unpacking |
| 0x34 | packed length of the second part |
| 0x38 | data |

With method 1 the two zlib streams follow each other, and together they give the pixels: blue, green, red, alpha, with the top row first. The engine refuses a width or height above 8,192.

## Open questions and notes

- For method 2: the same project found that a file named `YSSnp.dll` of a later engine is Google's Snappy, used there for saved games. Whether method 2 of YCG is the same packing wasn't checked there.

## Sources

- Date: no source
- [yuris-kernel, `ycg.rs`](https://github.com/NotFaceGUI/yuris-kernel/blob/c7bac2ef231fdec8e0d2b7bdab0431a046457832/crates/yu-format/src/ycg.rs)
- [GARbro, `ImageYCG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/YuRis/ImageYCG.cs)
- [arc_unpacker, `ycg_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/yuris/ycg_image_decoder.cc)
- Versions of the engine: [YU-RIS, downloads](https://yu-ris.net/download/index.html) and [history](https://yu-ris.net/history/index.html), in Japanese
