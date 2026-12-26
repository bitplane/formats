---
id: indeo-2
name: "Intel Indeo 2"
also_known_as: ["RT21"]
kinds: ["video"]
extensions: []
mime_types: []
platforms: ["Windows"]
developers: ["Intel"]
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
needs: ["samples", "date", "specification"]
---

# Intel Indeo 2

An early video codec of Intel for Video for Windows. Pairs of pixels are stored as steps from the line above or from the last frame. The stream lies in AVI files.

## How to recognise it

In AVI files the codec is `RT21`. A frame has a head of 48 bytes; no mark in it is known here.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/indeo2.c) (C) | reads it |
| [NihAV](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-indeo/src/codecs/indeo2.rs) (Rust) | reads it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [indeo2.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/indeo2.c) of FFmpeg
- [indeo2.rs](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-indeo/src/codecs/indeo2.rs) of NihAV

## Samples

None recorded yet.

## Original software

Intel Indeo, with Microsoft Video for Windows.

## Related formats

- [Audio Video Interleave (AVI)](../a/audio-video-interleave.md), where these streams lie
- [Cinepak](../c/cinepak.md) and [Microsoft Video 1](../m/microsoft-video-1.md), other codecs of the time

## Technical specification

### Picture

Brightness has full size. The two colour planes have a quarter of the width and a quarter of the height. The first line is the top one. The planes come in the order brightness, V, U.

### Frame head

| Offset | Size | Meaning |
|---|---|---|
| 18 | 1 | 0 = steps from the last frame, else a whole picture |
| 34 | 1 | bits 0–1: step table for brightness; bits 2–3: step table for colour |
| 48 | | packed data |

### Packed data

Bits are read from the lowest of each byte. The codes have up to 14 bits and stand for 143 numbers. Each number is one of two things:

- **1 to 127:** two pixels. The number picks a pair from the step table; there are four tables, each with values around 128.
- **128 and more:** a run of 2 × (number − 127) pixels.

| | Pair from the table | Run |
|---|---|---|
| Whole picture, first line | the two values themselves | value 128 |
| Whole picture, other lines | pixel above + value − 128 | copy of the line above |
| Steps from the last frame | old pixel + (value − 128) × 3 / 4 | pixels stay |

Results are held between 0 and 255. The code and step tables are in the sources of both readers.

## Open questions and notes

- FFmpeg reads only three things from the head. What the other bytes mean is open.
- Still to find: most of the frame head

## Sources

- Date: no source
- [indeo2.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/indeo2.c)
- [indeo2.rs](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-indeo/src/codecs/indeo2.rs)
