---
id: mpeg-1-video
name: "MPEG-1 video"
also_known_as: ["ISO/IEC 11172-2"]
kinds: ["video"]
extensions: ["m1v"]
mime_types: []
platforms: ["any"]
developers: ["ISO/IEC (MPEG)"]
first_released: "<=1993"
date_basis: "sourced limit: the standard is of 1993, as cited in the text of H.262"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["documentation"]
---

# MPEG-1 video

The video code of Video CD and of early video on computers. It follows [H.261](../h/h261-video.md) and adds pictures that are guessed from both a former and a later one. MPEG-2 grew out of it. A stream can stand alone in a file, but most lie in program streams together with sound.

## How to recognise it

A stream begins with the sequence head, the bytes 00 00 01 B3. If the next start code after the head is 00 00 01 B5, the stream is [MPEG-2](../m/mpeg-2-video.md).

| Container | Code |
|---|---|
| AVI | `mpg1`, `PIM1`, `BW10`, `XMPG` or the number 0x10000001 |
| QuickTime, MP4 | `m1v `, `m1v1`, `mpeg`, `mp1v` |
| Matroska | `V_MPEG1` |

These are the codes that FFmpeg knows.

## Versions and variants

- **Constrained parameters:** a bit in the head promises limits that every simple player can meet, among them a width of at most 768 pixels.
- **D pictures:** pictures with only the mean value of each block, for a quick search.

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/mpeg12dec.c) (C) | reads and writes it |
| [libmpeg2](https://github.com/cisco-open-source/libmpeg2/blob/5e8464c4011985d31a4042acea23f1023d8c7a75/libmpeg2/header.c) (C) | reads it |
| [PL_MPEG](https://github.com/phoboslab/pl_mpeg/blob/c871f2be022ece7ef4f64230b4fb8e1fb9eb6023/pl_mpeg.h) (C) | reads it, from a program stream or alone; no D pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ITU-T H.262](https://www.itu.int/rec/T-REC-H.262) (free): describes MPEG-2 and lists in annex D.9 where MPEG-1 differs. Read in the edition of 2000
- [pl_mpeg.h](https://github.com/phoboslab/pl_mpeg/blob/c871f2be022ece7ef4f64230b4fb8e1fb9eb6023/pl_mpeg.h) of PL_MPEG: a short and complete reader
- [mpeg12dec.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/mpeg12dec.c) and [mpegvideodec.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/mpegvideodec.c) of FFmpeg

The standard of its own, ISO/IEC 11172-2, is sold. It was not opened for this page.
- [MPEG_FAQ.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FMPEG%2FMPEG_FAQ.TXT): questions and answers on MPEG, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

- [DELTA.MPG](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FMPEG%2FDELTA.MPG), [FORM.MPG](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FMPEG%2FFORM.MPG), [MELT.MPG](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FMPEG%2FMELT.MPG), on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Original software

None recorded yet.

## Related formats

- [MPEG-2 video](../m/mpeg-2-video.md), its follower
- [MPEG program stream](../m/mpeg-program-stream.md) and [MPEG transport stream](../m/mpeg-transport-stream.md), where most streams lie
- [H.261](../h/h261-video.md), the forerunner
- [JPEG](../j/jpeg.md), with the same transform of 8 × 8 blocks

## Technical specification

All fields have the highest bit first. A start code is 00 00 01 and one more byte, and stands at a byte boundary.

### Start codes

| Last byte | Meaning |
|---|---|
| 00 | picture |
| 01–AF | slice; the number is the row of macroblocks where it begins, counted from 1 |
| B2 | user data, up to the next start code |
| B3 | sequence head |
| B7 | end of the sequence |
| B8 | group of pictures |

### Sequence head

| Bits | Meaning |
|---|---|
| 12 | width |
| 12 | height |
| 4 | shape of a pixel |
| 4 | frames per second: 1 = 23.976, 2 = 24, 3 = 25, 4 = 29.97, 5 = 30, 6 = 50, 7 = 59.94, 8 = 60 |
| 18 | bits per second in units of 400; 0x3FFFF means a changing rate |
| 1 | always 1 |
| 10 | size of the buffer that a reader needs, in units of 2048 bytes |
| 1 | constrained parameters |
| 1 [+ 64 × 8] | set: own weights for whole blocks follow, in zigzag order |
| 1 [+ 64 × 8] | set: own weights for differences follow, in zigzag order |

### Group of pictures

Time code with 25 bits (drop frame 1, hours 5, minutes 6, one bit 1, seconds 6, pictures 6), then a bit for a closed group and a bit for a broken link. The pictures of a closed group need nothing from the group before.

### Picture head

| Bits | Meaning |
|---|---|
| 10 | place in the order of showing, within the group |
| 3 | kind: 1 I, 2 P, 3 B, 4 D |
| 16 | delay for the buffer |
| 1 + 3 | P and B only: vectors count whole pixels; range of the forward vectors |
| 1 + 3 | B only: the same for the backward vectors |
| … | as long as a bit is 1, eight more bits follow |

An I picture stands alone. A P picture is guessed from the last I or P picture. A B picture is guessed from the I or P pictures on both sides, so these two are stored before it.

### Slice

Quantizer (5 bits), extra bytes as in the picture head, then macroblocks. A slice may run over several rows.

### Macroblock

16 × 16 pixels: four blocks of brightness and one block each of Cb and Cr, all 8 × 8. So the colour planes have half the width and height. The fields are:

1. The distance to the last macroblock that was stored (Huffman code). One longer code adds 33 to it, another one is only padding.
2. The kind (Huffman code). It says which of the next parts are there.
3. A new quantizer (5 bits).
4. Vectors, as differences to the vectors before, in half pixels.
5. A pattern that tells which of the six blocks are stored.
6. The blocks.

### Block

In a whole block the first value is a difference to the last block of the same plane: a Huffman code for the number of bits, then the bits. It counts 8 per step. All other values are pairs of a run of zeros and a value, in zigzag order, up to an end code. A pair without a code of its own has an escape code, 6 bits for the run and 8 bits for the value with sign. If these 8 bits are 0, eight more bits hold a value from 128 on; if they are 128, eight more bits hold a value minus 256.

**Real value**, with the value v, the quantizer q and the weight w of the place: 2 × v × q × w / 16 for whole blocks, and (2 × v + sign of v) × q × w / 16 for differences. An even result other than 0 is moved by one towards zero. The range is −2048 to 2047. Without own weights, differences have the weight 16 everywhere.

## Open questions and notes

- The Huffman tables are in H.262 (annex B) and in the readers. The free text and PL_MPEG agree on the points above.
- From left to right, a colour sample lies halfway between two brightness samples. In MPEG-2 it lies at the same place as one of them.

## Sources

- [ITU-T H.262](https://www.itu.int/rec/T-REC-H.262)
- [pl_mpeg.h](https://github.com/phoboslab/pl_mpeg/blob/c871f2be022ece7ef4f64230b4fb8e1fb9eb6023/pl_mpeg.h)
- [mpeg12dec.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/mpeg12dec.c)
- [mpegvideodec.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/mpegvideodec.c)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
