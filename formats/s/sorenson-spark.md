---
id: sorenson-spark
name: "Sorenson Spark"
also_known_as: ["Sorenson H.263", "FLV1", "Flash Video codec 2"]
kinds: ["video"]
extensions: []
mime_types: []
platforms: ["any"]
developers: ["Sorenson Media"]
first_released: "2002"
date_basis: "sourced: [Wikipedia](https://en.wikipedia.org/wiki/Sorenson_codec), with Flash MX; 2002-03"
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

# Sorenson Spark

The first video code of Flash, a form of [H.263](../h/h263-video.md) with a shorter picture head and free picture sizes. It lies in Flash films and in FLV files.

## How to recognise it

In [FLV](../f/flash-video.md) and [SWF](../s/swf.md) the codec number is 2. In AVI files the code is `FLV1` or `S263`. Each picture begins with 17 bits: sixteen zeros and a 1.

## Versions and variants

The number of the version is 0 or 1. It changes only the escape code of the blocks, see below.

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/flvdec.c) (C) | reads and writes it |
| [NihAV](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-flash/src/codecs/flv263.rs) (Rust) | reads it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [flvdec.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/flvdec.c) and [ituh263dec.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/ituh263dec.c) of FFmpeg
- [flv263.rs](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-flash/src/codecs/flv263.rs) of NihAV

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [H.263](../h/h263-video.md), the base
- [Flash Video (FLV)](../f/flash-video.md) and [SWF](../s/swf.md), where the streams lie
- [On2 VP6](../v/vp6-video.md), the next video code of Flash
- [Sorenson Video 1](../s/sorenson-video-1.md) and [Sorenson Video 3](../s/sorenson-video-3.md), other codes of the same maker for QuickTime

## Technical specification

All fields have the highest bit first.

### Picture head

| Bits | Meaning |
|---|---|
| 17 | 0000 0000 0000 0000 1 |
| 5 | version, 0 or 1 |
| 8 | number of the picture |
| 3 | size: 0 = width and height follow with 8 bits each, 1 = with 16 bits each, 2 = 352 × 288, 3 = 176 × 144, 4 = 128 × 96, 5 = 320 × 240, 6 = 160 × 120 |
| 2 | kind: 0 = I, 1 = P, 2 = P that no other picture needs |
| 1 | the reader should soften the block edges |
| 5 | quantizer |
| … | as long as a bit is 1, eight more bits follow |

### Macroblocks

They follow without groups, in the code of H.263. A macroblock may have one or four vectors.

After the escape code come:

| Version | Bits |
|---|---|
| 0 | last (1), run (6), value with sign (8). A value of −128 means that 11 more bits hold it: first the 5 lower ones, then the 6 upper ones with the sign |
| 1 | a bit s, last (1), run (6), value with sign: 7 bits if s is 0, 11 bits if s is 1 |

## Open questions and notes

- FFmpeg only skips the bit for softer edges.

## Sources

- [flvdec.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/flvdec.c)
- [ituh263dec.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/ituh263dec.c)
- [flv263.rs](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-flash/src/codecs/flv263.rs)
