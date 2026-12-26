---
id: magicyuv
name: "MagicYUV"
also_known_as: ["MAGY"]
kinds: ["video"]
extensions: []
mime_types: []
platforms: ["Windows"]
developers: ["MagicYUV"]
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
needs: ["samples", "date", "documentation", "specification", "versions"]
---

# MagicYUV

A fast codec that keeps every pixel exact, with 8 to 14 bits per value. Each frame has a full head of its own. The stream lies in AVI and QuickTime files.

## How to recognise it

A frame begins with the letters `MAGY`. In AVI files the codec is `MAGY` or one of the codes below; in QuickTime files one of the codes below.

## Versions and variants

The codes are `M`, a digit for the bits (8 = 8, 0 = 10, 2 = 12, 4 = 14 bits) and the colours: `RG`, `RA`, `G0` (gray), `Y0`, `Y2`, `Y4`, `YA`. Example: `M8RG`.

| Format byte | Colours | Bits |
|---|---|---|
| 0x65, 0x66 | RGB, RGB and transparency | 8 |
| 0x67, 0x68, 0x69 | YUV 4:4:4, 4:2:2, 4:2:0 | 8 |
| 0x6A | YUV 4:4:4 and transparency | 8 |
| 0x6B | gray | 8 |
| 0x6C, 0x76, 0x7B | YUV 4:2:2, 4:4:4, 4:2:0 | 10 |
| 0x6D, 0x6E | RGB, RGB and transparency | 10 |
| 0x6F, 0x70 | the same | 12 |
| 0x71, 0x72 | the same | 14 |
| 0x73 | gray | 10 |

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/magicyuv.c) (C) | reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [magicyuv.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/magicyuv.c) of FFmpeg

## Samples

None recorded yet.

## Original software

MagicYUV.

## Related formats

- [Audio Video Interleave (AVI)](../a/audio-video-interleave.md) and [QuickTime movie (MOV)](../q/quicktime-movie.md), where these streams lie
- [Huffyuv](../h/huffyuv.md), [Lagarith Lossless Codec](../l/lagarith.md) and [Ut Video](../u/ut-video.md), other codecs with the same aim

## Technical specification

Numbers have the low byte first.

### Frame head

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `MAGY` |
| 4 | 4 | length of the head, at least 32 |
| 8 | 1 | version, 7 |
| 9 | 1 | format byte |
| 10 | 1 | unknown |
| 11 | 1 | colour: 1 = BT.601, 2 = BT.709 |
| 12 | 1 | flags: 2 = interlaced, 4 = full range of values |
| 13 | 3 | unknown |
| 16 | 4 | width |
| 20 | 4 | height |
| 24 | 4 | width of a slice, the same as the width |
| 28 | 4 | height of a slice |
| 32 | 4 | unknown |

After the head:

1. for each plane, one number of 4 bytes per slice: where the slice starts, from the end of the head by the length in byte 4
2. the number of planes, 1 byte
3. one byte per slice and plane that FFmpeg skips
4. the lengths of the codes, for each plane one per value; they reach to the first slice

**Lengths:** the lower 7 bits are the length, 1 to 32. If the top bit is set, the next byte tells how many more times it comes.

**Codes:** counted up from 0, longest length first, by rising value inside each length.

### Slice

The first byte is 1 for plain values. The second is the way of predicting. Then come the codes, the highest bit first.

| Number | Predicted from |
|---|---|
| 1 | left; the first pixel of a line from the one above |
| 2 | left + above − above left; the first pixel of a line from the one above |
| 3 | the middle one of left, above, and left + above − above left; at the start of a line both left and above left are the first pixel of the line above |

The first line of a slice (the first two when interlaced) always goes by the left, from 0 on. In interlaced pictures the line above is two lines away.

RGB planes come in the order blue, green, red, and blue and red are the difference to green.

## Open questions and notes

- Only FFmpeg was found as a reader. NihAV has none; other sources were not searched in full.
- With median FFmpeg takes the first pixel of the line above as described. That comes from the code, not from a description.
- Still to find: unknown bytes in the head
- Still to find: other head versions

## Sources

- Date: no source
- [magicyuv.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/magicyuv.c)
