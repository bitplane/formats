---
id: dv-video
name: "DV"
also_known_as: ["DV", "DVCAM", "DVCPRO", "DIF"]
kinds: ["video"]
extensions: ["dv", "dif"]
mime_types: ["video/dv"]
platforms: ["any"]
developers: ["HD Digital VCR Conference"]
first_released: "1995"
date_basis: "sourced: the year of the first devices"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# DV

The format of digital camcorders with tape from 1995 on. A file is the same row of small blocks that goes over the cable from the camera. All pictures have the same size and stand alone. The standards are IEC 61834 and SMPTE 314M and 370M.

## How to recognise it

0x1F, 7, 0 at the start, then 0x3F or 0xBF.

## Versions and variants

- 25 Mbit/s: 120,000 bytes for a picture at 720 × 480, 144,000 at 720 × 576
- DVCPRO50 with twice and DVCPRO HD with four times the data
- Also inside of AVI (`dvsd`), QuickTime (`dvc `, `dvcp`) and MXF files

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays, converts and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`dv.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/dv.c), [`dvdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/dvdec.c) and [`dv_profile.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/dv_profile.c): reader

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Audio Video Interleave (AVI)](../a/audio-video-interleave.md), [QuickTime movie (MOV)](../q/quicktime-movie.md) and [Material eXchange Format (MXF)](../m/material-exchange-format.md) can hold it

## Technical specification

Everything is made of **blocks of 80 bytes** with 3 bytes of head. 150 of them (12,000 bytes) are a sequence. A picture has 10 sequences (30 pictures in a second) or 12 (25 pictures in a second).

| Blocks in a sequence | Meaning |
| --- | --- |
| 1 | head |
| 2 | time code |
| 3 | facts about the picture |
| 9 × 16 | 1 block with sound, 15 with pixels |

Which kind of DV it is: bit 7 of byte 3 of the picture (0 for 30, 1 for 25 pictures), and the lower 5 bits of the byte at 451 (0: 25 Mbit/s).

**Block with pixels:** head (3), quantizer in the lower 4 bits of a byte (1), then 76 bytes: four blocks of brightness with 14 bytes each and two blocks of colour (Cr, Cb) with 10 bytes each. Five such blocks make a segment. They belong to squares from five distant places of the picture, by a fixed rule.

**Colours:** at 30 pictures in a second one colour value for 4 × 1 pixels, at 25 one for 2 × 2.

**Block of 8 × 8:** the first value (9 bits, with sign), a bit for the kind of the transform (1 for two halves of 4 × 8), class (2 bits), then runs and values in one Huffman table up to the code for the end. What doesn't fit into its 14 or 10 bytes goes on in the free space of the other blocks, first of the same square, then of the same segment.

**Sound:** 16 bits at 48,000, 44,100 or 32,000 samples in a second for two channels, or 12 bits at 32,000 for four, high byte first, spread over the blocks of the picture by a fixed rule.

## Open questions and notes

- The standards are IEC 61834 and SMPTE ST 314 and ST 370, sold by the IEC and [SMPTE](https://www.smpte.org/standards). They weren't opened for this page: the facts come from the sources below.
- The Huffman table, the weights and the rules for the places are in FFmpeg's `dvdata.c` and `dv.c`, not on this page.

## Sources

- Date: <https://en.wikipedia.org/wiki/DV_(video_format)>
- [`dv.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/dv.c)
- [`dvdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/dvdec.c)
- [`dv_profile.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/dv_profile.c)
