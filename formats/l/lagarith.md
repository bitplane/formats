---
id: lagarith
name: "Lagarith Lossless Codec"
also_known_as: ["LAGS"]
kinds: ["video"]
extensions: []
mime_types: []
platforms: ["Windows"]
developers: ["Ben Greenwood"]
first_released: "2004"
date_basis: "sourced: [Wikipedia](https://en.wikipedia.org/wiki/Lagarith)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "specification"]
---

# Lagarith Lossless Codec

A codec that keeps every pixel exact, made for editing and storing video. It took the predicting of Huffyuv and packs the differences with a range coder. The stream lies in AVI files.

## How to recognise it

In AVI files the codec is `LAGS`. The first byte of a frame is a number from 1 to 11. A frame of 0 bytes shows the last picture again.

## Versions and variants

| First byte | Frame |
|---|---|
| 1 | plain pixels |
| 2 | RGB with 24 bits, width not a multiple of 4 |
| 3 | YUY2: colour at half the width |
| 4 | RGB with 24 bits |
| 5 | one gray for the whole picture |
| 6 | one colour for the whole picture |
| 7 | RGB in an old way of packing |
| 8 | RGB with transparency |
| 9 | one colour with transparency |
| 10 | YV12: colour at half the width and height |
| 11 | YV12 at half the size, doubled when shown |

## What opens it

| Program | What it does |
|---|---|
| [Lagarith](https://github.com/XhmikosR/lagarith/blob/7c12a2149a8973a369ca89a76886a4c99bc52fcc/src/lagarith.h) (C++) | the original for Windows; reads and writes it |
| [FFmpeg](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/lagarith.c) (C) | reads it, but not the kinds 1, 7 and 11 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [lagarith.h](https://github.com/XhmikosR/lagarith/blob/7c12a2149a8973a369ca89a76886a4c99bc52fcc/src/lagarith.h), [decompression.cpp](https://github.com/XhmikosR/lagarith/blob/7c12a2149a8973a369ca89a76886a4c99bc52fcc/src/decompression.cpp), [compression.cpp](https://github.com/XhmikosR/lagarith/blob/7c12a2149a8973a369ca89a76886a4c99bc52fcc/src/compression.cpp) and [compact.cpp](https://github.com/XhmikosR/lagarith/blob/7c12a2149a8973a369ca89a76886a4c99bc52fcc/src/compact.cpp) of the original
- [lagarith.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/lagarith.c) of FFmpeg

## Samples

None recorded yet.

## Original software

Lagarith by Ben Greenwood.

## Related formats

- [Audio Video Interleave (AVI)](../a/audio-video-interleave.md), where these streams lie
- [Huffyuv](../h/huffyuv.md), the model for the predicting
- [Ut Video](../u/ut-video.md) and [MagicYUV](../m/magicyuv.md), later codecs with the same aim

## Technical specification

Numbers have the low byte first.

### Frame

| Kind | After the first byte |
|---|---|
| 1 | the pixels |
| 5 | 1 byte gray |
| 6 | blue, green, red |
| 9 | blue, green, red, transparency |
| 2, 3, 4, 10, 11 | 4 bytes each: where the second and the third plane start, from the start of the frame; the first plane starts at byte 9 |
| 8 | the same with one number more for the fourth plane; the first plane starts at byte 13 |

The planes come in the order blue, green, red (and transparency); Y, U, V for YUY2; and Y, V, U for YV12. RGB planes start with the bottom line, and blue and red are the difference to green.

### Plane

| First byte | Data |
|---|---|
| 0 | range coder, no packing of zeros |
| 1–3 | 4 bytes: number of values that come out of the range coder; then the range coder; then packed zeros |
| 4 | plain values |
| 5–7 | only packed zeros, as 1–3 |
| 255 | one value for the whole plane, in the next byte |

**Packed zeros:** after as many zeros in a row as the first byte says (5–7 stand for 1–3), one byte tells how many more there are. The numbers 0, 1, 2 … are written there as 0, 255, 1, 254, 2 and so on.

**Range coder:** the data start with how often each of the 256 values comes. Each number is written with a short code for its count of bits and then the bits. After a number 0 comes another that says how many further zeros there are.

### Predicting

The first line goes by the value to the left. From the second line on it is the middle one of left, above, and left + above − above left, as in [Huffyuv](../h/huffyuv.md). Here the pixel to the left of a line is the last pixel of the line before. The start of the second line is a little different in each colour kind; both sources have the details.

## Open questions and notes

- FFmpeg fills a plane of kind 255 with the value. The original puts it only in the first pixel and lets the predicting do the rest. The result is the same.
- FFmpeg's source says that newer versions of the original no longer write kind 7.
- Still to find: the old frame kind 7

## Sources

- [lagarith.h](https://github.com/XhmikosR/lagarith/blob/7c12a2149a8973a369ca89a76886a4c99bc52fcc/src/lagarith.h)
- [decompression.cpp](https://github.com/XhmikosR/lagarith/blob/7c12a2149a8973a369ca89a76886a4c99bc52fcc/src/decompression.cpp)
- [compression.cpp](https://github.com/XhmikosR/lagarith/blob/7c12a2149a8973a369ca89a76886a4c99bc52fcc/src/compression.cpp)
- [compact.cpp](https://github.com/XhmikosR/lagarith/blob/7c12a2149a8973a369ca89a76886a4c99bc52fcc/src/compact.cpp)
- [lagarith.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/lagarith.c)
