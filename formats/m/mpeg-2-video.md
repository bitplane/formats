---
id: mpeg-2-video
name: "MPEG-2 video"
also_known_as: ["H.262", "ISO/IEC 13818-2"]
kinds: ["video"]
extensions: ["m2v"]
mime_types: []
platforms: ["any"]
developers: ["ITU-T", "ISO/IEC (MPEG)"]
first_released: "1995"
date_basis: "sourced: the first edition in the list of the [ITU](https://www.itu.int/rec/T-REC-H.262); 1995-07"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["versions", "samples"]
---

# MPEG-2 video

The video code of DVD, of digital television and of many cameras. It extends [MPEG-1](../m/mpeg-1-video.md) by half-pictures for television, finer colour and larger sizes. A stream can stand alone in a file, but most lie in program or transport streams.

## How to recognise it

A stream begins with the sequence head, the bytes 00 00 01 B3. The next start code after it is 00 00 01 B5. Without this second one it is [MPEG-1](../m/mpeg-1-video.md).

| Container | Code |
|---|---|
| AVI | `mpg2`, `MPEG`, `PIM2`, `DVR `, `MMES`, `LMP2`, `slif`, `EM2V`, `M701`–`M705`, `mpgv` or the number 0x10000002 |
| QuickTime, MP4 | `m2v1`, `mp2v`; HDV: `hdv1`–`hdv9`, `hdva`; IMX: `mx3n`, `mx3p`, `mx4n`, `mx4p`, `mx5n`, `mx5p`; XDCAM: `xdv1`–`xdvf`, `xd51`–`xd5f`, `xdhd`, `xdh2`; Avid: `AVmp` |
| Matroska | `V_MPEG2` |

These are the codes that FFmpeg knows. It also reads `VCR2`, a stream of ATI without a sequence head.

## Versions and variants

Profiles say which parts of the standard are used, levels how large a picture may be.

| Colour | Planes for Cb and Cr |
|---|---|
| 4:2:0 | half width and half height |
| 4:2:2 | half width |
| 4:4:4 | full size |

A picture can be a whole frame, or one half-picture (field) with every second line.

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/mpeg12dec.c) (C) | reads and writes it |
| [libmpeg2](https://github.com/cisco-open-source/libmpeg2/blob/5e8464c4011985d31a4042acea23f1023d8c7a75/libmpeg2/header.c) (C) | reads it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ITU-T H.262](https://www.itu.int/rec/T-REC-H.262): official description, the same text as ISO/IEC 13818-2. The edition of 2000 can be had freely and was read for this page. The link to the edition of 2012 led to a page that asks for an account
- [mpeg12dec.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/mpeg12dec.c) of FFmpeg
- [header.c](https://github.com/cisco-open-source/libmpeg2/blob/5e8464c4011985d31a4042acea23f1023d8c7a75/libmpeg2/header.c) of libmpeg2

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [MPEG-1 video](../m/mpeg-1-video.md), the forerunner
- [MPEG program stream](../m/mpeg-program-stream.md) and [MPEG transport stream](../m/mpeg-transport-stream.md), where most streams lie
- [DVB MPEG-2 stills and drips](../d/dvb-mpeg-2-still.md), a single picture in this code
- [PlayStation 2 IPU video](../p/ps2-ipu-video.md), a relative on the PlayStation 2
- [H.264 / AVC video](../h/h264-video.md), a later standard

## Technical specification

Start codes, sequence head, group head, picture head, slices, macroblocks and blocks are as in [MPEG-1](../m/mpeg-1-video.md). This page lists what is added or different. All fields have the highest bit first.

### Order

Sequence head, sequence extension, more extensions and user data; then for each picture an optional group head, the picture head, the picture coding extension, more extensions and the slices. The byte B7 as a start code ends the stream. The heads of the sequence may be repeated before any I or P picture.

An extension is the start code B5 and 4 bits that name it.

### Sequence head

In the 4 bits for the shape, 1 means square pixels. The others give the shape of the screen: 2 = 4:3, 3 = 16:9, 4 = 2.21:1.

### Sequence extension (1)

| Bits | Meaning |
|---|---|
| 8 | profile and level |
| 1 | only whole frames |
| 2 | colour: 1 = 4:2:0, 2 = 4:2:2, 3 = 4:4:4 |
| 2, 2 | upper bits of width and height |
| 12 | upper bits of the bit rate |
| 1 | always 1 |
| 8 | upper bits of the buffer size |
| 1 | no B pictures |
| 2, 5 | n and d: the frame rate is multiplied by (n + 1) / (d + 1) |

### Sequence display extension (2)

Kind of television signal (3 bits), a bit that says if three bytes follow for primaries, transfer and matrix of the colours, then the width to show (14 bits), a bit 1 and the height to show (14 bits).

### Quant matrix extension (3)

Up to four tables of 64 weights in zigzag order, each after a bit that says if it is there: whole blocks and differences, then the same two for the colour planes of 4:2:2 and 4:4:4.

### Picture coding extension (8)

| Bits | Meaning |
|---|---|
| 4 × 4 | range of the vectors: forward x and y, backward x and y. The fields in the picture head are not used |
| 2 | bits of the first value in whole blocks: 8 to 11 |
| 2 | 1 = upper half-picture, 2 = lower half-picture, 3 = whole frame |
| 1 | the upper half-picture is shown first |
| 1 | all macroblocks use whole-frame vectors and whole-frame blocks |
| 1 | whole macroblocks also have vectors, to hide errors |
| 1 | which table the quantizer uses: 2 × the number, or a table with uneven steps |
| 1 | a second Huffman table for whole blocks |
| 1 | the second order of values, for half-pictures |
| 1 | the first half-picture is shown again |
| 1 | for 4:2:0: like the whole-frame bit |
| 1 | the frame holds a single moment |
| 1 [+ 20] | set: data on an analogue signal |

### Slices and blocks

- A slice never runs over the end of a row. If the height is over 2800 lines, 3 more bits for the row stand at the beginning.
- With 4:2:2 a macroblock has two blocks for each colour, with 4:4:4 four.
- In a frame with two half-pictures, a macroblock can keep the lines of each half in blocks of their own.
- The escape code is followed by 6 bits for the run and always 12 bits for the value.
- **Real value:** (2 × v + k) × w × q / 32, where k is 0 for whole blocks and the sign of v for differences, limited to −2048 to 2047. If the sum of all 64 values is even, the lowest bit of the last value is turned over. MPEG-1 changes every even value instead.
- The first value of a whole block counts 8, 4, 2 or 1 per step for 8, 9, 10 or 11 bits.
- For frames with half-pictures the stored height is rounded up to a multiple of 32.

## Open questions and notes

- The standard also has layers for one stream in several qualities. FFmpeg and libmpeg2 were not checked for them.
- The Huffman tables are in annex B of the standard.
- Still to find: the edition of 2012

## Sources

- [ITU-T H.262](https://www.itu.int/rec/T-REC-H.262)
- [mpeg12dec.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/mpeg12dec.c)
- [header.c](https://github.com/cisco-open-source/libmpeg2/blob/5e8464c4011985d31a4042acea23f1023d8c7a75/libmpeg2/header.c)
