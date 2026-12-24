---
id: h264-video
name: "H.264 / AVC video"
also_known_as: ["H.264", "AVC", "MPEG-4 Part 10", "SVC", "MVC"]
kinds: ["video"]
extensions: ["h264", "264", "avc", "26l", "jsv"]
mime_types: ["video/H264"]
platforms: ["any"]
developers: ["ITU-T", "ISO/IEC (MPEG)"]
first_released: "2003"
date_basis: "sourced: the year of the first version"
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

# H.264 / AVC video

The most used packing for moving pictures since about 2005, on discs, in cameras, on TV and on the web. A bare file is a row of units with start marks. An addition, SVC, stores one film in several sizes and qualities at once.

## How to recognise it

0, 0, 0, 1 or 0, 0, 1 at the start, then mostly 0x67 or 0x27 (settings) or 9 (start of a picture). There is no sure sign.

## Versions and variants

- Bare units (Annex B of the standard) or inside of MP4, Matroska, AVI and transport streams
- SVC (Annex F, in older editions G): further layers for size, quality and time
- MVC (Annex G, in older editions H): several views, used for 3D films on Blu-ray
- [AVCI (AVC still in HEIF)](../a/avci-avc-still-in-heif.md) is the use for photos

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts it. Of SVC and MVC it shows only the lowest layer |
| [x264](https://www.videolan.org/developers/x264.html) | writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ITU-T H.264](https://www.itu.int/rec/T-REC-H.264): official description, free (edition of 2024)
- FFmpeg, [`h264.h`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/h264.h) and [`h264dec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/h264dec.c): kinds of units and check for the file

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [H.265 / HEVC video](../h/h265-video.md), its follower
- [Sorenson Video 3](../s/sorenson-video-3.md), built on an early draft
- [MP4 and the ISO base media format](../m/mp4-iso-media.md) tells how the units stand in MP4

## Technical specification

**File:** units, each behind the bytes 0, 0, 1. More 0 bytes can stand in front. Inside of a unit the byte 3 is put into 0, 0, 0 to 0, 0, 3 as 0, 0, 3, x and has to be taken out.

**Head of a unit** (1 byte, from the highest bit): 0 (1), 0 if no other picture needs it (2), kind (5).

| Kind | Meaning |
| --- | --- |
| 1 | slice of a picture |
| 2, 3, 4 | the same, cut into three parts |
| 5 | slice of a key picture (IDR) |
| 6 | other facts (SEI) |
| 7 | settings for a sequence (SPS) |
| 8 | settings for a picture (PPS) |
| 9 | start of a picture |
| 10, 11 | end of the sequence, end of the file |
| 12 | filling |
| 13 | more settings for transparency |
| 14 | SVC and MVC: facts about the next unit of the lowest layer |
| 15 | SVC and MVC: settings for the other layers |
| 16 | settings for depth pictures |
| 19 | slice for transparency |
| 20 | SVC and MVC: slice of another layer |
| 21 | slice for depth pictures (3D-AVC) |

In the kinds 14 and 20 three more bytes follow. The first bit is 1 for SVC: then key picture (1), priority (6), not guessed from the lower layer (1), layer of the size (3), layer of the quality (4), layer in time (3), and 5 more bits.

**SPS:** profile (1 byte), limits (1), level (1), then Golomb codes and single bits: number; only in the higher profiles kind of the colours, bits and tables for the quantizer; way of counting pictures, number of stored pictures, width and height in squares of 16 − 1, cut edges.

**How pictures are packed,** in short: squares of 16 × 16, guessed from neighbours or from up to 16 stored pictures with movement in 1/4 pixel, in parts down to 4 × 4. The rest goes through a transform in whole numbers of 4 × 4 or 8 × 8, then through CAVLC (tables) or CABAC (arithmetic coder). A filter makes the edges softer.

A reader that doesn't know SVC skips the kinds 14, 15 and 20 and shows the lowest layer.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Advanced_Video_Coding>
- [ITU-T H.264](https://www.itu.int/rec/T-REC-H.264)
- [`h264.h`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/h264.h)
- [`h264dec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/h264dec.c)
