---
id: yu-ris-ydg
name: "YU-RIS YDG picture"
also_known_as: ["YU-RIS Dynamic Graphic"]
kinds: ["raster"]
extensions: ["ydg"]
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
needs: ["date", "samples", "original software"]
---

# YU-RIS YDG picture

A picture for version 0.500 of the Japanese visual novel engine YU-RIS. It is cut into horizontal strips, each a complete QOI or WebP picture.

## How to recognise it

The file starts with `YDG`, a zero byte, `YU-RIS` and two zero bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |
| [msg-tool](https://github.com/lifegpc/msg-tool/blob/a0e131cf0d9642fdd5d59c9edc4cd013a4b842a0/src/scripts/yuris/img/ydg.rs) | turns it into PNG; its repository has a file with instructions for AI helpers (`AGENTS.md`) |
| [yuris-kernel](https://github.com/NotFaceGUI/yuris-kernel/blob/c7bac2ef231fdec8e0d2b7bdab0431a046457832/crates/yu-format/src/ydg.rs) | a rebuilt engine that reads it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [yuris-kernel, `ydg.rs`](https://github.com/NotFaceGUI/yuris-kernel/blob/c7bac2ef231fdec8e0d2b7bdab0431a046457832/crates/yu-format/src/ydg.rs): the header and the table in Chinese, taken from the engine and checked with files
- [GARbro, `ImageYDG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/YuRis/ImageYDG.cs)
- [msg-tool, `ydg.rs`](https://github.com/lifegpc/msg-tool/blob/a0e131cf0d9642fdd5d59c9edc4cd013a4b842a0/src/scripts/yuris/img/ydg.rs)

## Samples

None recorded yet.

## Original software

Version 0.500 of the engine is not offered on the maker's page. These are older:

- [YU-RIS, all current downloads](https://yu-ris.net/download/index.html): on the maker's page, with version 0.495 and older ones down to 0.292 of May 2010
- [YU-RIS 0.458](https://archive.org/details/yuris-sdk-0458-010-lzh): 24 January 2012
- [YU-RIS 0.460](https://archive.org/details/yuris-sdk-0460-012-lzh): 12 February 2012

That any of them writes this format is not proven.

None of them was opened for this page.

## Related formats

- [YU-RIS YCG picture](../y/yu-ris-ycg.md): the picture of older versions of the engine
- [Quite OK Image Format](../q/quite-ok-image-format.md) and [WebP](../w/webp.md): the strips

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 12 | `YDG` 00 `YU-RIS` 00 00 |
| 0x0C | 4 | 100 |
| 0x10 | 4 | 0x30, the length of the header |
| 0x14 | 4 | length of the file |
| 0x18 | 8 | 0 |
| 0x20 | 2 | width |
| 0x22 | 2 | height |
| 0x24 | 12 | 0 |
| 0x30 | 4 | number of strips, at most 16 |
| 0x34 | | 16 bytes per strip |

A strip has its place in the file and its length (4 bytes each), a byte with the coding (0 = QOI, 2 = WebP), a byte that isn't used, its height (2 bytes) and four bytes that aren't known. The strips are put together from top to bottom, and their heights add up to the height of the picture. They are parts of one picture, not frames of an animation.

## Open questions and notes

- GARbro and msg-tool read the number at 8 in a strip's entry as an x position and find the coding from the data. yuris-kernel found in the engine that it is the coding.

## Sources

- Date: no source
- [yuris-kernel, `ydg.rs`](https://github.com/NotFaceGUI/yuris-kernel/blob/c7bac2ef231fdec8e0d2b7bdab0431a046457832/crates/yu-format/src/ydg.rs)
- [GARbro, `ImageYDG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/YuRis/ImageYDG.cs)
- [msg-tool, `ydg.rs`](https://github.com/lifegpc/msg-tool/blob/a0e131cf0d9642fdd5d59c9edc4cd013a4b842a0/src/scripts/yuris/img/ydg.rs)
- Versions of the engine: [YU-RIS, downloads](https://yu-ris.net/download/index.html), in Japanese
