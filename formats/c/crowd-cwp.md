---
id: crowd-cwp
name: "Crowd CWP picture"
also_known_as: ["CWP", "AMP"]
kinds: ["raster"]
extensions: ["cwp", "amp"]
mime_types: []
platforms: ["Windows"]
developers: ["Crowd"]
first_released: "<=2006"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "documentation"]
---

# Crowd CWP picture

A PNG picture with the repeated parts of the file cut away, from visual novels by the Japanese maker Crowd and others.

## How to recognise it

Starts with `CWDP` or `AMNP`. Width and height follow, with the highest byte first, as in PNG.

## Versions and variants

The two signatures belong to the endings `.cwp` and `.amp`. The rest is the same.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows and writes it (it writes `CWDP`) |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | turns `CWDP` pictures into PNG |
| [arc_conv](https://github.com/amayra/arc_conv) | converts `.cwp` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageCWP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Crowd/ImageCWP.cs)
- [arc_unpacker, `cwp_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/crowd/cwp_image_decoder.cc)
- [arc_conv, `conv_zbm.asm`](https://github.com/amayra/arc_conv/blob/d620a97eda557e74f3ae50cc39826da2e23fd9fe/arc_conv/conv_zbm.asm)
- [asmodean, amp2bmp](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/amp2bmp.html) (archived): a tool with source for the `AMNP` pictures of a game of December 2006

## Samples

- [Yin-Yang! X-Change Alternative](https://archive.org/details/yin-yang-x-change-alternative): `xca/cg/B_010.cwp`, `B_011.cwp` and `B_020.cwp` of 14 September 2006 (not opened)

## Original software

- [Yin-Yang! X-Change Alternative](https://archive.org/details/yin-yang-x-change-alternative), the English edition of 2007, for Windows

It was not opened for this page.

## Related formats

- [Crowd CWD and CWL picture](../c/crowd-cwd.md) and [Crowd ZBM picture](../c/crowd-zbm.md): other pictures by the same maker

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `CWDP` or `AMNP` |
| 4 | 13 | the contents of the PNG header chunk: width, height, bit depth, colour type, compression, filter, interlace |
| 17 | 4 | the checksum of that chunk |
| 21 | 4 | length of the first data chunk |
| 25 | | the contents of that chunk, its checksum, and all further chunks as in PNG |
| end | 1 | a zero byte |

To get a PNG back, put the PNG signature, the length 13 and `IHDR` before the header, `IDAT` before the data, and the rest of an empty `IEND` chunk at the end. Red and blue are swapped in the picture, so a normal PNG reader shows wrong colours. The readers take alpha as opaque.

## Open questions and notes

None recorded yet.

## Sources

- [GARbro, `ImageCWP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Crowd/ImageCWP.cs)
- [arc_unpacker, `cwp_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/crowd/cwp_image_decoder.cc)
- [arc_conv, `conv_zbm.asm`](https://github.com/amayra/arc_conv/blob/d620a97eda557e74f3ae50cc39826da2e23fd9fe/arc_conv/conv_zbm.asm)
- [asmodean, amp2bmp](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/amp2bmp.html)
