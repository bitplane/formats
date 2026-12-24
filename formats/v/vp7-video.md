---
id: vp7-video
name: "On2 VP7"
also_known_as: ["VP7"]
kinds: ["video"]
extensions: []
mime_types: []
platforms: ["any"]
developers: ["On2 Technologies"]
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
needs: ["date", "samples"]
---

# On2 VP7

A video code of On2 between [VP6](../v/vp6-video.md) and [VP8](../v/vp8-video.md). It already has the 4 × 4 blocks and most of the plan of VP8.

## How to recognise it

The code of the container tells it. In AVI files it is `VP70` or `VP71`. The frame has no mark.

## Versions and variants

Profile 0 and profile 1. Profile 1 can have chances that hold for one frame only.

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/vp8.c) (C) | reads it |
| [NihAV](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-duck/src/codecs/vp7.rs) (Rust) | reads it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [vp8.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/vp8.c) of FFmpeg, which also reads VP7
- [vp7.rs](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-duck/src/codecs/vp7.rs) and [vp78.rs](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-duck/src/codecs/vp78.rs) of NihAV

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [VP8](../v/vp8-video.md), the follower
- [On2 VP6](../v/vp6-video.md), the forerunner

## Technical specification

### Frame head

The first three bytes make a number with the low byte first.

| Bits | Meaning |
|---|---|
| 0 | 0 = key frame |
| 1–3 | profile, 0 or 1 |
| 4–23 | size of the first part |

The first part begins at byte 4 in profile 0 and at byte 3 in profile 1. The second part, with the coefficients, follows it directly. Both are in the arithmetic code of VP8.

The first part holds, in this order:

| Bits | Meaning |
|---|---|
| 12, 12 | width and height; key frames only |
| 2, 2 | scaling of each; key frames only |
| … | four features that can change from macroblock to macroblock: quantizer, strength of the filter, update of the golden frame, step from line to line. Each has a bit "in use", then the chances and up to four values |
| 7 | quantizer for the AC values of brightness. Five others follow, each with a bit and 7 bits if the bit is 1; else they are like the first |
| 1 | this frame becomes the golden one; not in key frames |
| 1 | profile 1 only: the chances stay for later frames |
| 1 | profile 1 only, not in key frames: 0 = the next field is missing |
| 1, 8, 8 | fading of the last frame: a bit, then two signed values if it is 1 |
| 1 | profile 0: kind of filter |
| 1, 15 × 4 | an order of its own for the coefficients |
| 1 | profile 1: kind of filter |
| 6, 3 | strength and sharpness of the filter |
| … | changes to the chances, then the macroblocks |

### Picture

Colour is 4:2:0. The blocks, the block with the DC values of a macroblock and the ways to guess a block from its neighbours are close to [VP8](../v/vp8-video.md). There are two old frames to take from: the last and the golden one.

## Open questions and notes

- In profile 0 NihAV reads the bit for the kind of filter but then always uses the normal one. FFmpeg uses the bit.

## Sources

- Date: no source
- [vp8.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/vp8.c)
- [vp7.rs](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-duck/src/codecs/vp7.rs)
- [vp78.rs](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-duck/src/codecs/vp78.rs)
