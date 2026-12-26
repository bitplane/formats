---
id: prores-video
name: "Apple ProRes"
also_known_as: ["ProRes 422", "ProRes 4444", "SMPTE RDD 36"]
kinds: ["video"]
extensions: []
mime_types: []
platforms: ["any"]
developers: ["Apple"]
first_released: "2007"
date_basis: "sourced: [Wikipedia](https://en.wikipedia.org/wiki/Apple_ProRes), with Final Cut Studio 2"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["documentation", "samples", "specification"]
---

# Apple ProRes

The video code of Apple for editing. Each frame stands alone and is large, so that a cut can be made anywhere. It lies in QuickTime files.

## How to recognise it

A frame has the letters `icpf` at offset 4.

| Code in QuickTime | Kind |
|---|---|
| `apco` | 422 Proxy |
| `apcs` | 422 LT |
| `apcn` | 422 |
| `apch` | 422 HQ |
| `ap4h` | 4444 |
| `ap4x` | 4444 XQ |

In Matroska the code is `V_PRORES`. `aprn` and `aprh` are [ProRes RAW](../p/prores-raw.md), which is another format.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/proresdec.c) (C) | reads and writes it |
| [prores-go](https://github.com/theaaf/prores-go/blob/6fd015ca3fa1c015619dff8d5d14b0218210eb6a/frame.go) (Go) | reads it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [proresdec.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/proresdec.c) of FFmpeg
- [frame.go](https://github.com/theaaf/prores-go/blob/6fd015ca3fa1c015619dff8d5d14b0218210eb6a/frame.go), [picture.go](https://github.com/theaaf/prores-go/blob/6fd015ca3fa1c015619dff8d5d14b0218210eb6a/picture.go), [slice.go](https://github.com/theaaf/prores-go/blob/6fd015ca3fa1c015619dff8d5d14b0218210eb6a/slice.go) and [bitstream.go](https://github.com/theaaf/prores-go/blob/6fd015ca3fa1c015619dff8d5d14b0218210eb6a/bitstream.go) of prores-go

Apple's own description, SMPTE RDD 36, was not opened for this page.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Apple ProRes RAW](../p/prores-raw.md), for the raw data of cameras
- [Avid DNxHD and DNxHR](../d/dnxhd.md), the rival of Avid
- [QuickTime movie (MOV)](../q/quicktime-movie.md), where the frames lie

## Technical specification

All numbers have the high byte first and the highest bit first.

### Frame

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | size of the frame |
| 4 | 4 | `icpf` |
| 8 | 2 | size of the head from here on |
| 10 | 2 | version, 0 or 1 |
| 12 | 4 | maker of the writing program, four letters |
| 16 | 2 | width |
| 18 | 2 | height |
| 20 | 1 | bits 7–6: 2 = 4:2:2, 3 = 4:4:4. Bits 3–2: 0 = whole frame, 1 = two fields, upper first, 2 = two fields, lower first |
| 21 | 1 | not read by the two readers |
| 22 | 3 | colour: primaries, curve, matrix |
| 25 | 1 | lower 4 bits: transparency, 0 = none, 1 = 8 bits, 2 = 16 bits |
| 26 | 1 | not used |
| 27 | 1 | bit 1: matrix for brightness follows; bit 0: matrix for colour follows |
| 28 | 64 each | the matrices |

Without a matrix for brightness all its values are 4. Without one for colour that for brightness is used. After the head comes one picture, or two if there are fields.

### Picture

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | size of this head × 8 |
| 1 | 4 | size of the picture |
| 5 | 2 | number of slices |
| 7 | 1 | bits 5–4: a slice is 1, 2, 4 or 8 macroblocks wide; lower 4 bits: height, 0 |
| 8 | 2 each | size of each slice |

Then the slices follow. A macroblock has 16 × 16 pixels. At the right edge a row is filled with slices of half the width, a quarter and so on.

### Slice

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | size of this head × 8 |
| 1 | 1 | quantizer, 1 to 224. Above 128 it stands for (q − 96) × 4 |
| 2 | 2 | size of the Y data |
| 4 | 2 | size of the Cb data |
| 6 | 2 | size of the Cr data, only if the head has 8 bytes; else it is the rest |

The data of Y, Cb, Cr and transparency follow.

### Values

The pixels have 10 bits, or 12 in the 4444 kinds, and are stored with a cosine transform of 8 × 8. In each slice stand first the DC values of all blocks as differences. Then come the other values, one place in the block after the other, each time for all blocks: a run of zeros, a value and a sign. The code for each number is of the Rice or the Exp-Golomb kind and depends on the number before it.

The blocks of a macroblock stand in the order upper left, upper right, lower left, lower right for brightness. For colour in 4:4:4 the lower left comes before the upper right; in 4:2:2 there are only an upper and a lower one. There are two orders for the places in a block, one for whole frames and one for fields.

## Open questions and notes

- How transparency is packed wasn't studied. It isn't a cosine transform.
- Still to find: the description by Apple (RDD 36)
- Still to find: the coding of transparency

## Sources

- [proresdec.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/proresdec.c)
- [frame.go](https://github.com/theaaf/prores-go/blob/6fd015ca3fa1c015619dff8d5d14b0218210eb6a/frame.go)
- [picture.go](https://github.com/theaaf/prores-go/blob/6fd015ca3fa1c015619dff8d5d14b0218210eb6a/picture.go)
- [slice.go](https://github.com/theaaf/prores-go/blob/6fd015ca3fa1c015619dff8d5d14b0218210eb6a/slice.go)
- [bitstream.go](https://github.com/theaaf/prores-go/blob/6fd015ca3fa1c015619dff8d5d14b0218210eb6a/bitstream.go)
