---
id: qlie-dpng
name: "QLIE DPNG picture"
also_known_as: []
kinds: ["raster"]
extensions: ["png"]
mime_types: []
platforms: ["Windows"]
developers: ["ワームスエンタテイメント"]
first_released: "<=2012"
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

# QLIE DPNG picture

A large picture cut into [PNG](../p/png.md) files, from the Japanese visual novel engine QLIE. Empty parts are left out.

## How to recognise it

The file starts with `DPNG`. It can have the ending `.png`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the whole picture |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | puts the parts together and writes a PNG |
| [msg-tool](https://github.com/lifegpc/msg-tool) | reads and writes it |
| [exfp3](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/exfp3.html) by asmodean | writes each part as a file; a script with it joins them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageDPNG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Qlie/ImageDPNG.cs)
- [arc_unpacker, `dpng_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/qlie/dpng_image_decoder.cc)
- [msg-tool, `dpng.rs`](https://github.com/lifegpc/msg-tool/blob/a0e131cf0d9642fdd5d59c9edc4cd013a4b842a0/src/scripts/qlie/image/dpng.rs): its repository has a file with instructions for AI helpers (`AGENTS.md`)
- [asmodean, `exfp3`](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/exfp3.html): an archived page with the tool

## Samples

None recorded yet.

## Original software

QLIE is a set of tools for making games on Windows 98 SE to Vista. An [old copy of its site](https://web.archive.org/web/20080723213624/http://www.qlie.net/) of 2008, in Japanese, names the games made with it. Neither the tools nor an unchanged game was found. The Internet Archive was searched by the name of the engine and by the titles of several games.

## Related formats

- [PNG](../p/png.md): what is inside
- [QLIE ARGB picture](../q/qlie-argb.md) and [QLIE ABMP picture set](../q/qlie-abmp.md): other pictures of the same engine

## Technical specification

Numbers have four bytes, low byte first.

| Offset | Meaning |
|---|---|
| 0x00 | `DPNG` |
| 0x04 | not known |
| 0x08 | number of parts |
| 0x0C | width of the whole picture |
| 0x10 | height of the whole picture |
| 0x14 | parts, one after the other |

Each part has 28 bytes and then its PNG file:

| Offset | Meaning |
|---|---|
| 0x00 | left edge in the whole picture |
| 0x04 | top edge |
| 0x08 | width |
| 0x0C | height |
| 0x10 | length of the PNG file; 0 = this part is empty |
| 0x14 | not known, 8 bytes |

What no part covers is transparent.

## Open questions and notes

None recorded yet.

## Sources

- [GARbro, `ImageDPNG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Qlie/ImageDPNG.cs)
- [arc_unpacker, `dpng_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/qlie/dpng_image_decoder.cc)
- [msg-tool, `dpng.rs`](https://github.com/lifegpc/msg-tool/blob/a0e131cf0d9642fdd5d59c9edc4cd013a4b842a0/src/scripts/qlie/image/dpng.rs)
- [asmodean, `exfp3`](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/exfp3.html)
