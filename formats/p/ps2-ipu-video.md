---
id: ps2-ipu-video
name: "PlayStation 2 IPU video"
also_known_as: ["IPU", "raw IPU video"]
kinds: ["video"]
extensions: ["ipu"]
mime_types: []
platforms: ["PlayStation 2"]
developers: ["Sony"]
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

# PlayStation 2 IPU video

A film for the chip of the PlayStation 2 that unpacks pictures (IPU). Every picture stands alone and is stored much like a key picture of MPEG-2, but without most of its heads. Games such as SingStar, EyeToy and The Getaway used it.

## How to recognise it

The letters `ipum` at the start, followed by numbers other than 0 at 4, 8, 10 and 12.

## Versions and variants

- With the parts of a picture row by row, or column by column

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`ipudec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/ipudec.c), [`ipu_parser.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/ipu_parser.c) and [`mpeg12dec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/mpeg12dec.c) (`ipu_decode_frame`): reader
- Reverse Engineering Wiki, [PS2 IPU Video](https://rewiki.miraheze.org/wiki/PS2_IPU_Video): description
- The codes are those of the standards ISO/IEC 11172-2 (MPEG-1 video) and ISO/IEC 13818-2 (MPEG-2 video)
- [PlayStation 2 SDK, CDs](https://archive.org/details/PS2_SDK_CD-ROM_DUMPS): `sce/doc/ee/libref/libipu.txt` in `DTL-S12000_1.0.iso`, Sony's text on the library for the chip

## Samples

None recorded yet.

## Original software

- [PlayStation 2 SDK, CDs](https://archive.org/details/PS2_SDK_CD-ROM_DUMPS): `DTL-S12000_1.0.iso` has examples for the chip in the folder `sce/ee/sample/ipu`
- [The Getaway](https://archive.org/details/the-getaway_20230721) (Team Soho)
- [The Getaway: Black Monday, preview](https://archive.org/details/the-getaway-black-monday-preview-sep-2004) (Team Soho, September 2004)
- [SingStar Party](https://archive.org/details/SingStar_Party_SCES-52830_PlayStation_2) (2004)
- [EyeToy: Play 2, review copy](https://archive.org/details/eyetoy-play-2-sces-52748-review) (September 2004)

## Related formats

- [MPEG-2 video](../m/mpeg-2-video.md), whose codes it uses

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | `ipum` |
| 4 | 4 | size of the file |
| 8 | 2 | width |
| 10 | 2 | height |
| 12 | 4 | number of pictures |
| 16 | | pictures |

The number of pictures in a second isn't stored. FFmpeg takes 25.

**Picture:** a byte with flags, then bits from the highest to the lowest, filled up to a whole byte, then the bytes 0, 0, 1, 0xB0. After the last picture 0, 0, 1, 0xB1 follows.

| Bit of the flags | Meaning |
| --- | --- |
| 0–1 | bits of the first number of a square, less 8 |
| 2 | 1: each part has a bit for the kind of transform |
| 4 | 1: other order of the 64 numbers (alternate scan of MPEG-2) |
| 5 | 1: other table of codes (`intra_vlc_format` of MPEG-2) |
| 6 | 1: factors that aren't even steps (`q_scale_type` of MPEG-2) |
| 7 | 1: codes of MPEG-1, 0: codes of MPEG-2 |

The parts of 16 × 16 pixels each have:

1. a bit 1, but not in the first part
2. `1`, or `01` if a new factor follows
3. a bit for the kind of transform, if bit 2 of the flags is set. FFmpeg skips it
4. the factor, 5 bits, after `01`
5. six squares of 8 × 8 as in a key picture: four of brightness, Cb, Cr

The first numbers start from 128 × 2 to the power of flags bits 0–1. The factor starts at 1. The table for the 64 numbers is the standard one for key pictures.

By the wiki the parts are stored column by column in Buzz!, EyeToy and SingStar and row by row in The Getaway and Ultraman. Nothing in the file is known that tells them apart. FFmpeg goes row by row.

## Open questions and notes

- The wiki and FFmpeg agree on the head and the flags.

## Sources

- Date: no source
- [`ipudec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/ipudec.c)
- [`ipu_parser.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/ipu_parser.c)
- [`mpeg12dec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/mpeg12dec.c)
- [PS2 IPU Video](https://rewiki.miraheze.org/wiki/PS2_IPU_Video)
