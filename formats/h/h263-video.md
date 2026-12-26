---
id: h263-video
name: "H.263"
also_known_as: ["ITU-T H.263", "H.263+", "H.263++"]
kinds: ["video"]
extensions: ["h263"]
mime_types: []
platforms: ["any"]
developers: ["ITU-T"]
first_released: "1996"
date_basis: "sourced: [Wikipedia](https://en.wikipedia.org/wiki/H.263), first published; 1996-03"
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

# H.263

A video code for video telephones on slow lines. It follows [H.261](../h/h261-video.md) and became the base of [MPEG-4 Visual](../m/mpeg-4-visual.md), [Sorenson Spark](../s/sorenson-spark.md) and the first [RealVideo](../r/realvideo.md). Mobile phones stored it in 3GP files. A stream can also stand alone in a file.

## How to recognise it

Each picture begins with the 22 bits 0000 0000 0000 0000 1000 00, that is the bytes 00 00 and a byte from 80 to 83. In the bits after the 8 bits of the picture number stand a 1 and a 0. This is no sure sign for one picture alone.

| Container | Code |
|---|---|
| AVI | `H263`, `X263`, `T263`, `L263`, `VX1K`, `ZyGo`, `M263`, `lsvm`, `U263`, `VSM4`; `I263` for Intel's kind |
| QuickTime, MP4, 3GP | `s263`, `h263`, `H263` |

These are the codes that FFmpeg knows.

## Versions and variants

| Size | Width × height |
|---|---|
| sub-QCIF | 128 × 96 |
| QCIF | 176 × 144 |
| CIF | 352 × 288 |
| 4CIF | 704 × 576 |
| 16CIF | 1408 × 1152 |

The longer picture head of later editions allows other sizes in steps of 4 pixels. Annexes D to W of the standard add modes that sender and receiver agree on. Files mostly use the plain form.

`I263` of Intel has its own picture head; FFmpeg and NihAV have a reader for it.

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/ituh263dec.c) (C) | reads and writes it, with a part of the annexes |
| [NihAV](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-codec-support/src/codecs/h263/decoder.rs) (Rust) | has the shared part; reads the kinds of Intel, Flash and RealVideo |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ITU-T H.263](https://www.itu.int/rec/T-REC-H.263): official description, free (read in the edition of 01/2005)
- [ituh263dec.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/ituh263dec.c) and [h263dec.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/h263dec.c) of FFmpeg

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [H.261](../h/h261-video.md), the forerunner
- [MPEG-4 Visual](../m/mpeg-4-visual.md), [Sorenson Spark](../s/sorenson-spark.md), [Microsoft MPEG-4 and Windows Media Video 7 and 8](../m/ms-mpeg4-video.md) and [RealVideo](../r/realvideo.md), which build on it
- [MP4 and the ISO base media format](../m/mp4-iso-media.md), whose relative 3GP holds it

## Technical specification

All fields have the highest bit first.

### Picture head

| Bits | Meaning |
|---|---|
| 22 | start: 0000 0000 0000 0000 1000 00, at a byte boundary |
| 8 | number of the picture, in steps of 1/29.97 second |
| 1, 1 | always 1; always 0 (tells it from H.261) |
| 1, 1, 1 | split screen, document camera, end of a frozen picture |
| 3 | size: 1 sub-QCIF, 2 QCIF, 3 CIF, 4 4CIF, 5 16CIF, 7 = longer head |
| 1 | 0 = I picture, 1 = P picture |
| 1 | annex D: vectors may point out of the picture |
| 1 | annex E: arithmetic code in place of the Huffman codes |
| 1 | annex F: four vectors and overlapping |
| 1 | annex G: a P and a B picture in one |
| 5 | quantizer |
| 1 [+ 2] | several streams in one |
| … | with annex G: number (3) and quantizer (2) of the B picture |
| … | as long as a bit is 1, eight more bits follow |

**Longer head** (size 7): in place of the five bits after the size come 3 bits u. If u is 1, 18 bits follow: size (3; 6 = own size), own clock (1), a bit each for the annexes D, E, F, I, J, K, N, R, S and T, then 1, 0, 0, 0. In any case 9 bits follow: kind (3: 0 I, 1 P, 2 PB, 3 B, 4 EI, 5 EP), annex P, annex Q, rounding, 0, 0, 1. The bits for several streams come next. An own size has 23 bits: shape of a pixel (4), w (9), 1, h (9); the picture is (w + 1) × 4 wide and h × 4 high.

### Groups

A picture is cut into groups of whole rows of macroblocks: one row each for up to 400 lines, two up to 800, four above. All but the first can have a head: 17 bits 0000 0000 0000 0000 1, the number (5 bits), 2 bits that are the same in all groups of a picture, quantizer (5).

### Macroblock

Four blocks of brightness and one each of Cb and Cr, each 8 × 8.

1. P pictures only: a bit. 1 = nothing stored, take the pixels of the last picture.
2. Kind, and which of the two colour blocks are stored (one Huffman code).
3. Which of the four brightness blocks are stored (Huffman code; the pattern is turned over in macroblocks that are guessed).
4. If the kind says so, 2 bits that change the quantizer: 0 = −1, 1 = −2, 2 = +1, 3 = +2.
5. If guessed, the vector: two Huffman codes, as differences to the middle one of three neighbours, in half pixels.
6. The blocks.

### Block

The first value of a whole block has 8 bits and counts 8 per step; 255 stands for 128, while 0 and 128 are not used. All other values are events of last, run and value in one Huffman code with a bit for the sign. An event without a code of its own is the escape 0000011, then last (1), run (6) and value with sign (8). The order is zigzag.

**Real value**, for a value v and quantizer q: q × (2 × |v| + 1), one less if q is even, with the sign of v.

## Open questions and notes

- The Huffman tables are in the standard.
- FFmpeg checks a file for several picture heads in good order before it takes it as H.263.

## Sources

- [ITU-T H.263](https://www.itu.int/rec/T-REC-H.263)
- [ituh263dec.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/ituh263dec.c)
- [h263dec.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/h263dec.c)
