---
id: h265-video
name: "H.265 / HEVC video"
also_known_as: ["H.265", "HEVC", "SHVC", "MV-HEVC", "Dolby Vision"]
kinds: ["video"]
extensions: ["h265", "265", "hevc"]
mime_types: ["video/H265"]
platforms: ["any"]
developers: ["ITU-T", "ISO/IEC (MPEG)"]
first_released: "2013"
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

# H.265 / HEVC video

The follower of H.264, used for films in 4K, by TV and by phones. A bare file is a row of units with start marks. Additions store further layers (SHVC), several views (MV-HEVC) or data for bright screens (Dolby Vision).

## How to recognise it

0, 0, 0, 1 or 0, 0, 1 at the start, then mostly 0x40, 1 (settings for the layers). There is no sure sign.

## Versions and variants

- Bare units (Annex B of the standard) or inside of MP4, Matroska and transport streams
- SHVC (Annex H): further layers for size and quality
- MV-HEVC (Annex G): several views, also used by Apple for films with depth
- Dolby Vision: HEVC with one or two layers and extra data for each picture
- [HEIF](../h/heif.md) uses it for photos

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts it, also two views of MV-HEVC |
| [x265](https://www.videolan.org/developers/x265.html) | writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ITU-T H.265](https://www.itu.int/rec/T-REC-H.265): official description, free, with SHVC and MV-HEVC (edition of 2024)
- FFmpeg, [`hevc.h`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/hevc/hevc.h) and [`hevcdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/hevcdec.c): kinds of units and check for the file
- FFmpeg, [`dovi_isom.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/dovi_isom.c): reader for the box of Dolby Vision

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [H.264 / AVC video](../h/h264-video.md) and [H.266 / VVC video](../v/vvc-video.md), the standards before and after it

## Technical specification

**File:** units, each behind the bytes 0, 0, 1. More 0 bytes can stand in front. Inside of a unit the byte 3 is put into 0, 0, 0 to 0, 0, 3 as 0, 0, 3, x and has to be taken out.

**Head of a unit** (2 bytes, from the highest bit): 0 (1), kind (6), number of the layer (6), level in time + 1 (3).

| Kind | Meaning |
| --- | --- |
| 0 to 9 | slice of a picture |
| 16 to 21 | slice of a key picture (BLA 16 to 18, IDR 19 and 20, CRA 21) |
| 32 | settings for the layers (VPS) |
| 33 | settings for a sequence (SPS) |
| 34 | settings for a picture (PPS) |
| 35 | start of a picture |
| 36, 37 | end of the sequence, end of the file |
| 38 | filling |
| 39, 40 | other facts (SEI) |
| 62, 63 | free in the standard. Dolby Vision: extra data for a picture, second layer |

**Layers:** units with the layer 0 are a normal film, which any reader can show. In SHVC and MV-HEVC other layers are guessed from it. What they mean (view, size, quality) is told in the VPS.

**Dolby Vision** in MP4 has a box `dvcC`, `dvvC` or `dvwC`: version (1, 1), then bits: profile (7), level (6), extra data there (1), second layer there (1), first layer there (1), to which other system the first layer fits (4), and more. The extra data tells how the values of the picture are changed for the screen.

**How pictures are packed,** in short: squares of up to 64 × 64 are cut into four again and again down to 8 × 8. Parts are guessed from neighbours in 35 ways or from stored pictures with movement in 1/4 pixel. The rest goes through a cosine transform of 4 × 4 to 32 × 32 and an arithmetic coder for single bits (CABAC). Two filters follow.

## Open questions and notes

- The layout of the extra data of Dolby Vision isn't described here.

## Sources

- Date: <https://en.wikipedia.org/wiki/High_Efficiency_Video_Coding>
- [ITU-T H.265](https://www.itu.int/rec/T-REC-H.265)
- [`hevc.h`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/hevc/hevc.h)
- [`hevcdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/hevcdec.c)
- [`dovi_isom.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/dovi_isom.c)
