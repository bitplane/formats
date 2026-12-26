---
id: vp8-video
name: "VP8"
also_known_as: ["RFC 6386"]
kinds: ["video"]
extensions: []
mime_types: []
platforms: ["any"]
developers: ["On2 Technologies", "Google"]
first_released: "2008"
date_basis: "sourced: [Wikipedia](https://en.wikipedia.org/wiki/VP8); 2008-09-13"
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

# VP8

The video code of the first WebM files. On2 made it; Google bought On2 and gave the code away in May 2010. A still picture in the WebP format is one key frame of VP8.

## How to recognise it

A key frame has the bytes 9D 01 2A at offset 3, and bit 0 of the first byte is 0.

| Container | Code |
|---|---|
| Matroska, WebM | `V_VP8` |
| AVI | `VP80` |
| QuickTime, MP4 | `vp08` |

These are the codes that FFmpeg knows.

## Versions and variants

Versions 0 to 3 in the frame head choose the filter for vectors: 0 = six points, 1 and 2 = straight line between two points, 3 = whole pixels for colour.

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/vp8.c) (C) | reads it; writes it with libvpx |
| [NihAV](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-duck/src/codecs/vp8.rs) (Rust) | reads it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [RFC 6386](https://www.rfc-editor.org/rfc/rfc6386): the full description with the source code of a reader, free
- [vp8.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/vp8.c) of FFmpeg

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [WebP](../w/webp.md), still pictures with this code
- [VP9](../v/vp9-video.md), the follower
- [On2 VP7](../v/vp7-video.md), the forerunner
- [Matroska and WebM](../m/matroska.md) and [IAVF video](../i/iavf-video.md), containers for it

## Technical specification

### Frame head

The first three bytes make a number with the low byte first.

| Bits | Meaning |
|---|---|
| 0 | 0 = key frame |
| 1–3 | version |
| 4 | 1 = show this frame |
| 5–23 | size of the first part |

In a key frame follow 9D 01 2A and two 16-bit numbers with the low byte first, for the width and the height. The lower 14 bits are the size. The upper 2 bits ask the player to enlarge the picture: 0 = not, 1 = by 5/4, 2 = by 5/3, 3 = by 2.

### Arithmetic code

Everything else is stored as yes-or-no questions with a chance in 256ths that the answer is 0. The range starts at 255 and is split at 1 + (((range − 1) × chance) >> 8). Plain numbers are read with a chance of 128, highest bit first.

The first part holds, in this order:

| Bits | Meaning |
|---|---|
| 1, 1 | colour space (0 = as in BT.601) and whether values must be held between 0 and 255 (0 = yes); key frames only |
| 1 … | segments: up to four groups of macroblocks with their own quantizer and filter strength |
| 1, 6, 3 | kind of filter, strength, sharpness |
| 1 … | changes of the strength by frame used and by kind of macroblock |
| 2 | number of coefficient parts: 1, 2, 4 or 8 |
| 7 | quantizer, then five differences for the other kinds of values, each a bit, 4 bits and a sign |
| … | which old frames this one replaces; not in key frames |
| 1 | the chances stay for later frames |
| 1 | this frame becomes the last frame; not in key frames |
| … | changes to the chances of the coefficients |
| 1, 8 | macroblocks without coefficients are marked, and the chance for it |
| … | the other chances for frames that are not key frames |
| … | kinds and vectors of all macroblocks |

After the first part stand the sizes of all coefficient parts but the last, 3 bytes each with the low byte first, and then the parts. The rows of macroblocks are given to the parts in turn.

### Picture

Colour is 4:2:0. If the width or height is not a multiple of 16, the right columns and lower rows are cut off. A macroblock has sixteen 4 × 4 blocks of brightness and four of each colour. Most macroblocks also have a block with the sixteen DC values of brightness, which has a transform of its own.

A macroblock is guessed from its neighbours (from the mean, from above, from the left, or by "true motion", which adds both and takes away the corner), or each 4 × 4 block in one of ten ways. Or it comes from the last, the golden or the third old frame with a vector in quarter pixels. A macroblock can also be split into parts with their own vectors.

## Open questions and notes

None recorded yet.

## Sources

- [RFC 6386](https://www.rfc-editor.org/rfc/rfc6386)
- [vp8.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/vp8.c)
