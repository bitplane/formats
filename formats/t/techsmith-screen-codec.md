---
id: techsmith-screen-codec
name: "TechSmith Screen Capture Codec"
also_known_as: ["TSCC", "Camtasia codec", "TechSmith Screen Codec 2", "TSCC2"]
kinds: ["video"]
extensions: []
mime_types: []
platforms: ["Windows"]
developers: ["TechSmith"]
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
needs: ["samples", "date", "software that opens it"]
---

# TechSmith Screen Capture Codec

The codecs of Camtasia for recordings of the screen. The first keeps every pixel exact. The second, TSCC2, gives up some exactness and works with blocks. The streams lie in AVI files and in files of Camtasia.

## How to recognise it

In AVI files the codecs are `tscc` and `TSC2`. A frame of the first is a zlib stream, so its first byte is often 0x78. A frame of the second starts with 0 or 1.

## Versions and variants

| Code | Way of packing |
|---|---|
| `tscc` | run-length code inside zlib; 8, 16, 24 or 32 bits per pixel |
| `TSC2` | blocks of 4 × 4 with a transform; brightness and two colours at full size |

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/tscc.c) (C) | reads both |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [tscc.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/tscc.c) of FFmpeg, for the first codec
- [tscc2.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/tscc2.c) of FFmpeg, for the second

## Samples

None recorded yet.

## Original software

TechSmith Camtasia.

## Related formats

- [Microsoft RLE video](../m/microsoft-rle-video.md), with the same run-length code
- [Audio Video Interleave (AVI)](../a/audio-video-interleave.md), where these streams lie

## Technical specification

### TSCC

Each frame is one zlib stream. Unpacked it holds the run-length code of [Microsoft RLE video](../m/microsoft-rle-video.md), from the bottom line up, with 8, 16, 24 or 32 bits per pixel. Pixels that the code skips keep the colour of the last frame. With 16 bits a pixel has 5 bits each for red, green and blue.

### TSCC2: frame

Numbers have the low byte first; bits are read from the lowest of each byte. The picture is cut into blocks of 16 × 8 pixels. All three planes have full size.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | 0 = same picture as before, 1 = coded frame |
| 1 | 1 | first step size, from 2 on; also picks the code tables |
| 2 | 1 | second step size, in the same way |
| 3 | 1 | not used by the reader |
| 4 | 4 | length of the list of block kinds |
| 8 | | list of block kinds, then the block rows |

**List of block kinds:** one byte per run, the lower 6 bits are the number of blocks and the upper 2 bits the kind: 1 = coded with the first step size, 2 = with the second, 0 and 3 = unchanged.

**Block row:** the length comes first. If the first byte is odd, it is the length plus 1. If it is even, the length is a 4-byte number divided by 2. Length 0 means that the whole row is unchanged.

### TSCC2: block

Each coded block has its three planes one after the other. Every plane starts with a bit:

- 1, then 1: one value of 8 bits for the whole plane of the block
- 1, then 0: 128 plain values of 8 bits
- 0: eight small blocks of 4 × 4, two rows of four, coded with a transform

In a small block the first number is the mean value. It is a step from that of the small block before; the first in a plane is stored plain in 8 bits. Then comes how many other numbers there are, and a code for each: the lower 4 bits are the zeros before it, the upper 8 bits its signed value. A special code in each table says that the code itself follows plain, with 8 bits for mean values and 12 for the others. The numbers go in zigzag order. They are multiplied by the step size and put through a whole-number transform of 4 × 4.

## Open questions and notes

- No second reader was found; NihAV has none.
- Still to find: a second reader for TSCC2

## Sources

- Date: no source
- [tscc.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/tscc.c)
- [tscc2.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/tscc2.c)
