---
id: evc-video
name: "MPEG-5 EVC video"
also_known_as: ["EVC", "Essential Video Coding", "ISO/IEC 23094-1"]
kinds: ["video"]
extensions: ["evc"]
mime_types: []
platforms: ["any"]
developers: ["ISO/IEC (MPEG)"]
first_released: "2020"
date_basis: "sourced: the year of the standard"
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

# MPEG-5 EVC video

A packing for moving pictures whose basic part uses only methods whose patents have run out. A bare file is a row of units with sizes, not with start marks as in H.264.

## How to recognise it

No signature. The first 4 bytes are the size of a unit of the kind 24 (settings).

## Versions and variants

- Baseline and Main profile

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | finds the pictures and unpacks them with the library xevd |
| [xeve](https://github.com/mpeg5/xeve) and [xevd](https://github.com/mpeg5/xevd) | write and unpack it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`evcdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/evcdec.c) and [`evc.h`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/evc.h): reader for the file and kinds of units

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [H.265 / HEVC video](../h/h265-video.md) and [H.266 / VVC video](../v/vvc-video.md) have a similar plan

## Technical specification

**File:** units, each with its size in front (4, high byte first).

**Head of a unit** (2 bytes, from the highest bit): 0 (1), kind + 1 (6), level in time (3), 0 (5), extension (1).

| Kind | Meaning |
| --- | --- |
| 0 | slice of a picture |
| 1 | slice of a key picture (IDR) |
| 24 | settings for a sequence (SPS) |
| 25 | settings for a picture (PPS) |
| 26 | tables for filters (APS) |
| 27 | filling |
| 28 | other facts (SEI) |

**How pictures are packed,** in short: squares of up to 64 pixels (Baseline) are cut into four again and again, guessed from neighbours or from other pictures, and the rest goes through a cosine transform and an arithmetic coder. The Main profile adds many tools that can be switched off one by one.

## Open questions and notes

- The standard is [ISO/IEC 23094-1](https://www.iso.org/standard/57797.html), which is sold. It wasn't opened for this page: the facts come from the sources below.

## Sources

- Date: <https://en.wikipedia.org/wiki/Essential_Video_Coding>
- [`evcdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/evcdec.c)
- [`evc.h`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/evc.h)
