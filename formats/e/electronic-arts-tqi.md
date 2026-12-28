---
id: electronic-arts-tqi
name: "Electronic Arts TQI"
also_known_as: ["TQI", "UV2", "EA TQI"]
kinds: ["video"]
extensions: ["uv2", "wve", "tgq", "tgv"]
mime_types: []
platforms: ["DOS", "Windows", "PlayStation", "game consoles"]
developers: ["Electronic Arts"]
first_released: "<=1997"
date_basis: "sourced limit: the [demo of Wing Commander: Prophecy](https://archive.org/details/WCPDEMO) is of December 1997; the [list of games in the MultimediaWiki](https://wiki.multimedia.cx/index.php/Electronic_Arts_Formats) says that the game uses the format"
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

# Electronic Arts TQI

A way of packing pictures in true colour in an [Electronic Arts film](../e/electronic-arts-film.md). Every picture stands alone and is packed nearly like a key picture of MPEG-1.

## How to recognise it

Blocks `pIQT` in the film file.

## Versions and variants

- None known

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`eatqi.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/eatqi.c), [`mpeg12.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/mpeg12.c) and [`eaidct.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/eaidct.c): reader
- The codes are those of the standard ISO/IEC 11172-2 (MPEG-1 video)

## Samples

- [MPlayer samples: ea-wve](http://samples.mplayerhq.hu/game-formats/ea-wve/): `asceticVirtues.wve` and `networkBackbone.wve` from Alpha Centauri

## Original software

- [Wing Commander: Prophecy, demo](https://archive.org/details/WCPDEMO), Origin, December 1997, for Windows
- [Sid Meier's Alpha Centauri, demo](https://archive.org/details/SidMeiersAlphaCentauri_1020), Firaxis, 1999, for Windows

## Related formats

- [Electronic Arts film](../e/electronic-arts-film.md): the file around it
- [Electronic Arts TGQ](../e/electronic-arts-tgq.md): describes the transform

## Technical specification

Numbers have the low byte first. Places count from the start of the data, after name and size of the block.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 2 | width |
| 2 | 2 | height |
| 4 | 1 | quality k |
| 5 | 3 | unknown |
| 8 | | bits |

There are 15 pictures in a second. The data is taken as numbers of 4 bytes with the low byte first, and the bits of each are read from the highest to the lowest.

The parts of 16 × 16 pixels go from left to right and from top to bottom, without any head of their own. Each has six squares of 8 × 8: four of brightness, then Cb, then Cr. A square is stored as in a key picture of MPEG-1:

1. The first number as a difference to that of the square before of the same kind (brightness, Cb or Cr), with the codes of MPEG-1. The numbers start at 0 at the top of the picture and are never set back.
2. The other numbers with the codes for run and level of MPEG-1, in zigzag order, up to the end code `10`. A square without other numbers has only the end code.

**Factors.** M is the standard table for key pictures in MPEG-1 and A the table named on [Electronic Arts TGQ](../e/electronic-arts-tgq.md).

- first number: × (A[0] × M[0] / 2048)
- others: f = (A × M × (215 − 2 × k) × 5 + 32) / 16384. The amount of the number is multiplied by f and divided by 16, less 1, and then made odd by setting the lowest bit. The sign comes afterwards

The transform back is the one described on [Electronic Arts TGQ](../e/electronic-arts-tgq.md).

## Open questions and notes

- This rests on one reader. No search for a second one was made.

## Sources

- Date: the [demo of Wing Commander: Prophecy](https://archive.org/details/WCPDEMO) is of December 1997; the [list of games in the MultimediaWiki](https://wiki.multimedia.cx/index.php/Electronic_Arts_Formats) says that the game uses the format
- [`eatqi.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/eatqi.c)
- [`mpeg12.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/mpeg12.c)
- [`eaidct.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/eaidct.c)
