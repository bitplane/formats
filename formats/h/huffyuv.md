---
id: huffyuv
name: "Huffyuv"
also_known_as: ["HFYU", "FFVHUFF", "HYMT"]
kinds: ["video"]
extensions: []
mime_types: []
platforms: ["Windows"]
developers: ["Ben Rudiak-Gould"]
first_released: "2000"
date_basis: "sourced: [Wikipedia](https://en.wikipedia.org/wiki/Huffyuv)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "versions"]
---

# Huffyuv

A fast codec for captured video that keeps every pixel exact. Each value is predicted from its neighbours and the difference is packed with Huffman codes. The stream lies in AVI files. FFmpeg made two wider forms of it.

## How to recognise it

In AVI files the codec is `HFYU`. FFmpeg's own forms are `FFVH` and `HYMT`. The frames have no mark. The code tables follow the picture head in the head of the AVI stream.

## Versions and variants

| Form | How to know it |
|---|---|
| Version 1 | the lower 3 bits of the bit depth in the picture head are not 0; they name the way of predicting |
| Version 2 | those bits are 0 and more bytes follow the picture head; the usual form |
| First version | those bits are 0 and nothing follows; fixed code tables |
| `FFVH` | form of FFmpeg for more kinds of colour and more bits per value |
| `HYMT` | form of FFmpeg that cuts the picture into slices |

| Bits per pixel | Colours |
|---|---|
| 16 | brightness at full size, colour at half the width (YUY2) |
| 24 | blue, green, red |
| 32 | the same and transparency |

## What opens it

| Program | What it does |
|---|---|
| [Huffyuv 2.1.1](https://github.com/XhmikosR/huffyuv/blob/a4ab0bef576c7adba966c27e0f7d1833f299afe7/src/huffyuv.cpp) (C++) | the original for Windows; reads and writes it |
| [FFmpeg](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/huffyuvdec.c) (C) | reads and writes all forms |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [readme.txt](https://github.com/XhmikosR/huffyuv/blob/a4ab0bef576c7adba966c27e0f7d1833f299afe7/readme.txt), [huffyuv.cpp](https://github.com/XhmikosR/huffyuv/blob/a4ab0bef576c7adba966c27e0f7d1833f299afe7/src/huffyuv.cpp), [huffyuv.h](https://github.com/XhmikosR/huffyuv/blob/a4ab0bef576c7adba966c27e0f7d1833f299afe7/src/huffyuv.h) and [tables.cpp](https://github.com/XhmikosR/huffyuv/blob/a4ab0bef576c7adba966c27e0f7d1833f299afe7/src/tables.cpp) of the original
- [huffyuvdec.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/huffyuvdec.c) of FFmpeg

## Samples

None recorded yet.

## Original software

Huffyuv by Ben Rudiak-Gould.

## Related formats

- [Audio Video Interleave (AVI)](../a/audio-video-interleave.md), where these streams lie
- [Lagarith Lossless Codec](../l/lagarith.md) and [Ut Video](../u/ut-video.md), later codecs with the same aim
- [FFV1](../f/ffv1.md), another exact codec from FFmpeg

## Technical specification

### Head

The picture head of the AVI stream (40 bytes, as in [BMP](../b/bmp.md)) names a size longer than 40, and these bytes follow in version 2:

| Offset | Size | Meaning |
|---|---|---|
| 40 | 1 | way of predicting: 0 left, 1 gradient, 2 median; plus 64 if blue and red are stored as difference to green |
| 41 | 1 | real bits per pixel: 16, 24 or 32 |
| 42 | 1 | bits 4–5: 1 = interlaced, 2 = not, 0 = by the height |
| 43 | 1 | 0 |
| 44 | | three tables with the lengths of the codes |

The bit depth in the picture head itself is at least 24 there. The original predicts RGB pictures by left or gradient and YUY2 pictures by left, gradient or median. FFmpeg also knows bit 6 of the third byte: new code tables in every frame.

**Tables of lengths:** one for brightness (or blue), one for U (or green) and one for V (or red), 256 values each. In each byte the lower 5 bits are a length and the upper 3 bits how often it comes. If the upper bits are 0, the next byte is the number. The original ends the tables with a zero byte.

**Codes:** they are given out from the longest length to the shortest, by rising value inside each length, counting up from 0.

### Frame

A frame is a row of 32-bit numbers, low byte first. Bits are read from the highest of each number.

| Kind | Beginning of the frame, 8 bits each |
|---|---|
| YUY2 | V, second Y, U, first Y |
| RGB24 | red, green, blue, unused |
| RGB32 | transparency, red, green, blue |

After that come codes. YUY2 goes Y, U, Y, V. RGB pictures start with the bottom line; with the difference to green, green comes first in each pixel, then blue and red.

### Predicting

- **Left:** the value before, also across the end of a line.
- **Gradient:** left + above − above left. This is done as left first, and then the line above is added.
- **Median:** the middle one of left, above, and left + above − above left. The first line and the first 4 pixels of the second line go by left. In interlaced pictures these are the first two lines and the first 4 pixels of the third.

In interlaced pictures the line above is two lines away.

## Open questions and notes

- **The readers differ** for version 1. The original reads code tables that follow the picture head at byte 40. FFmpeg uses the fixed tables and asks in a remark whether such files exist.
- The original has a user setting for the height from which a picture is taken as interlaced. FFmpeg uses more than 288 lines.
- Still to find: whether files of the first version with their own code tables exist

## Sources

- [readme.txt](https://github.com/XhmikosR/huffyuv/blob/a4ab0bef576c7adba966c27e0f7d1833f299afe7/readme.txt)
- [huffyuv.cpp](https://github.com/XhmikosR/huffyuv/blob/a4ab0bef576c7adba966c27e0f7d1833f299afe7/src/huffyuv.cpp)
- [huffyuv.h](https://github.com/XhmikosR/huffyuv/blob/a4ab0bef576c7adba966c27e0f7d1833f299afe7/src/huffyuv.h)
- [tables.cpp](https://github.com/XhmikosR/huffyuv/blob/a4ab0bef576c7adba966c27e0f7d1833f299afe7/src/tables.cpp)
- [huffyuvdec.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/huffyuvdec.c)
