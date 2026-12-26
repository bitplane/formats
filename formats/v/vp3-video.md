---
id: vp3-video
name: "On2 VP3"
also_known_as: ["VP3", "VP4"]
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

# On2 VP3

A video code of On2 that was later given away and became [Theora](../t/theora-video.md). This page also covers VP4, which follows the same plan with other codes. Streams lie in AVI and in containers of games.

## How to recognise it

A frame has no mark. The code of the container tells it.

| Container | Code |
|---|---|
| AVI | `VP30`, `VP31` (VP3), `VP40` (VP4) |
| QuickTime | `VP31` |

These are the codes that FFmpeg knows.

## Versions and variants

- **VP3.0:** an early form with other codes for runs, kinds and vectors.
- **VP3.1:** the form that Theora is built on.
- **VP4:** new codes for runs, vectors and coefficients.

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/vp3.c) (C) | reads VP3 and VP4 |
| [NihAV](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-duck/src/codecs/vp3.rs) (Rust) | reads VP3 and VP4 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Theora Specification](https://www.theora.org/doc/Theora.pdf): appendix B lists what differs in VP3 and has its fixed tables
- [vp3.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/vp3.c) of FFmpeg
- [vp3.rs](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-duck/src/codecs/vp3.rs) of NihAV

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Theora](../t/theora-video.md), the follower
- [On2 VP6](../v/vp6-video.md) and [On2 VP7](../v/vp7-video.md), later codes of the same maker
- [Metal Gear Solid: The Twin Snakes film](../m/metal-gear-solid-vp3.md) and [Nullsoft Streaming Video (NSV)](../n/nullsoft-video-nsv.md), containers with VP3

## Technical specification

All fields have the highest bit first. The width and height come from the container and are rounded up to 16. Colour is 4:2:0. The origin is the lower left corner.

### Frame head

| Bits | Meaning |
|---|---|
| 1 | 0 = key frame |
| 1 | not used |
| 6 | quality step |

A key frame goes on:

| Bits | Meaning |
|---|---|
| 8 | 0 in VP3.1 and VP4. In VP3.0 this is the width in macroblocks, and 8 bits with the height follow; nothing else |
| 5 | version: 1 = VP3.1, 3 = VP4 |
| 1 | kind of coding, 0 |
| 2 | not used |

In VP4 come then the height and the width in macroblocks (8 bits each), two pairs of 5 and 3 bits for scaling, all 1, and 2 more bits.

### VP3.1

The rest is coded as in Theora, with these differences:

- The limits, scales, matrices and Huffman codes are fixed.
- Only 4:2:0, and only one quality step for each frame.
- A run of 4129 is not followed by a new first bit.
- A macroblock with four vectors always stores all four.

### VP4

- Which blocks are stored is coded for each macroblock, with patterns that depend on the one before.
- Vectors have Huffman codes that depend on the last vector.
- The four table numbers of a frame (DC and AC, brightness and colour) stand together, and the coefficients are stored block by block.
- The DC value is guessed from up to two of the four neighbours.

## Open questions and notes

- **The readers differ on VP3.0.** FFmpeg skips one byte of the key frame head and then reads the data as VP3.1. NihAV has codes of its own for runs, kinds and vectors of VP3.0. No sample was tried.
- Still to find: samples of version 3.0

## Sources

- Date: no source
- [Theora Specification](https://www.theora.org/doc/Theora.pdf)
- [vp3.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/vp3.c)
- [vp3.rs](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-duck/src/codecs/vp3.rs)
