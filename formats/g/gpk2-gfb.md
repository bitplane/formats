---
id: gpk2-gfb
name: "GPK2 GFB picture"
also_known_as: ["GFB"]
kinds: ["raster"]
extensions: ["gfb"]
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
needs: ["date", "samples", "documentation"]
---

# GPK2 GFB picture

A bitmap, plain or packed, from GPK2, an engine for Japanese visual novels on Windows.

## How to recognise it

The file starts with `GFB` and a space.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | turns it into PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageGFB.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Gpk2/ImageGFB.cs): all depths
- [arc_unpacker, `gfb_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/gpk2/gfb_image_decoder.cc): the same layout

## Samples

None recorded yet.

## Original software

- [Studio Ryokucha games](https://archive.org/details/studio-ryokucha_20231223), Windows: `プリンセス小夜曲.rar` in the folder `[051125] プリンセス小夜曲` is Princess Serenade, November 2005, a game for adults that GARbro names for this engine

It was not opened for this page.

## Related formats

None known.

## Technical specification

All numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `GFB` and a space |
| 0x0C | 4 | packed size; 0 = not packed |
| 0x10 | 4 | unpacked size |
| 0x14 | 4 | place of the pixels |
| 0x1C | 4 | width |
| 0x20 | 4 | height |
| 0x26 | 2 | bits per pixel: 8, 16, 24 or 32 |
| 0x40 | | palette, when the pixels don't start here |

Nothing is known about the bytes between them.

The palette has 256 colours, blue first, then green and red. It fills the space up to the pixels, so a colour has as many bytes as a 256th of that space.

Pixels are 8-bit palette numbers, 16 bits with 5 for red, 6 for green and 5 for blue, or blue, green, red and alpha in 24 or 32 bits. The bottom row comes first. A row has as many bytes as the unpacked size divided by the height. With 32 bits, GARbro uses the alpha only if it isn't 0 everywhere.

LZSS uses a window of 4,096 bytes, filled with zeroes, with writing started at 0xFEE. A flag byte, read from the lowest bit, says for eight items whether each is a plain byte (1) or a copy (0). A copy is two bytes: the low 8 bits of the place in the window, then the high 4 bits of the place (upper half) and the length less 3 (lower half).

## Open questions and notes

- arc_unpacker's author had no file with 8 bits to test.

## Sources

- Date: no source
- [GARbro, `ImageGFB.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Gpk2/ImageGFB.cs)
- [arc_unpacker, `gfb_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/gpk2/gfb_image_decoder.cc)
