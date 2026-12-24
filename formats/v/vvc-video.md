---
id: vvc-video
name: "H.266 / VVC video"
also_known_as: ["VVC", "H.266", "ISO/IEC 23090-3"]
kinds: ["video"]
extensions: ["266", "vvc", "h266"]
mime_types: ["video/H266"]
platforms: ["any"]
developers: ["ITU-T", "ISO/IEC (MPEG)"]
first_released: "2020"
date_basis: "sourced: the text was finished in July and approved by the ITU on 29 August 2020"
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

# H.266 / VVC video

The follower of H.265. It needs about half of the data for the same picture. A bare file is a row of units with start marks.

## How to recognise it

0, 0, 0, 1 or 0, 0, 1 at the start, then mostly a unit of the kind 14 or 15. There is no sure sign.

## Versions and variants

- Bare units (Annex B of the standard) or inside of MP4 and transport streams
- [VVC still image (VVIC)](../v/vvc-still-image.md) is the use for photos

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts it |
| [VVdeC](https://github.com/fraunhoferhhi/vvdec) and [VVenC](https://github.com/fraunhoferhhi/vvenc) | unpack and write it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ITU-T H.266](https://www.itu.int/rec/T-REC-H.266): official description, free (edition of 2023)
- FFmpeg, [`vvc.h`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/vvc.h) and [`vvcdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/vvcdec.c): kinds of units and check for the file

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [H.265 / HEVC video](../h/h265-video.md), from which it was made

## Technical specification

**File:** units, each behind the bytes 0, 0, 1. More 0 bytes can stand in front. Inside of a unit the byte 3 is put into 0, 0, 0 to 0, 0, 3 as 0, 0, 3, x and has to be taken out.

**Head of a unit** (2 bytes, from the highest bit): 0 (1), 0 (1), number of the layer (6), kind (5), level in time + 1 (3).

| Kind | Meaning |
| --- | --- |
| 0 to 3 | slice of a picture |
| 7, 8 | slice of a key picture (IDR) |
| 9 | slice of a key picture (CRA) |
| 10 | picture from which the film gets whole again step by step |
| 12 | which layers to show |
| 13, 14 | settings for the decoder and for the layers |
| 15 | settings for a sequence (SPS): size, bits, tools |
| 16 | settings for a picture (PPS) |
| 17, 18 | tables for filters, brightness and scaling (APS) |
| 19 | head of a picture |
| 20 | start of a picture |
| 21, 22 | end of the sequence, end of the file |
| 23, 24 | other facts (SEI) |
| 25 | filling |

**How pictures are packed,** in short: squares of up to 128 pixels are cut in two, three or four. Parts are guessed from their neighbours in 67 directions or by a small matrix, or from other pictures with movement in 1/16 pixel, also turned and stretched. The rest goes through cosine and sine transforms and an arithmetic coder for single bits (CABAC). Four filters follow.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Versatile_Video_Coding>
- [ITU-T H.266](https://www.itu.int/rec/T-REC-H.266)
- [`vvc.h`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/vvc.h)
- [`vvcdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/vvcdec.c)
