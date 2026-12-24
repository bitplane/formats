---
id: h261-video
name: "H.261"
also_known_as: ["ITU-T H.261", "px64"]
kinds: ["video"]
extensions: ["h261", "261"]
mime_types: []
platforms: ["any"]
developers: ["ITU-T (CCITT)"]
first_released: "1988"
date_basis: "sourced: the first edition of the standard"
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

# H.261

The first widely used standard for packing moving pictures, made for video telephones on ISDN lines. MPEG-1, H.263 and later ones follow its plan. A file is the bare row of bits.

## How to recognise it

The first 20 bits are 0x00010: the bytes 0, 1 and a byte below 0x10. This is no sure sign.

## Versions and variants

- QCIF, 176 × 144, and CIF, 352 × 288

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays, converts and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ITU-T H.261](https://www.itu.int/rec/T-REC-H.261): official description, free (edition of 1993)
- FFmpeg, [`h261dec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/h261dec.c): reader

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [MPEG-1 video](../m/mpeg-1-video.md) and [H.263](../h/h263-video.md), its followers
- [MPEG program stream](../m/mpeg-program-stream.md), a file around MPEG-1 and MPEG-2

## Technical specification

Bits are read from the highest one.

**Picture:** start 0x00010 (20 bits), number (5), split screen (1), camera for documents (1), end of a frozen picture (1), size (1: 0 QCIF, 1 CIF), still picture off (1, see below), 1 unused bit, then as long as a bit is 1 eight more bits, then groups.

**Group** of 11 × 3 squares: start 0x0001 (16), number (4), quantizer (5), as long as a bit is 1 eight more bits, then squares. CIF has the groups 1 to 12, two side by side. QCIF has 1, 3 and 5.

**Square** of 16 × 16, with four blocks of brightness and one each of Cb and Cr: number as the distance to the last one that was sent (Huffman code; for the first of a group its number from 1 on), kind (Huffman code), and as the kind tells a quantizer (5 bits), a movement (x and y as differences to the square before, Huffman codes, up to ±15 whole pixels; the square before counts as 0 for the squares 1, 12 and 23 of a group, after a gap, and if it had no movement), and a pattern that tells which blocks have data. Squares that are left out stay as in the last picture.

**Block of 8 × 8:** in squares without a guess the first value has 8 bits and counts 8 each. 255 stands for 128, that is 1024; 0 and 128 aren't used. The others are runs and values in Huffman codes, in zigzag order, up to `10`. Large ones are `000001`, run (6), value (8, with sign). A value v with the quantizer q becomes q × (2 × |v| + 1), one less if q is even, with the sign of v.

For the colours the movement is halved and cut towards 0.

Moved squares can be made softer with a filter (1/4, 1/2, 1/4 in both directions inside of the block; pixels at the edge of the block are left as they are in the direction across the edge). It is switched on for a whole square.

**Still picture:** if that bit is 0, four pictures one after the other make one with twice the width and height. The lower 2 bits of the picture number tell which one it is: 0 even columns and even rows, 1 even columns and odd rows, 2 odd columns and odd rows, 3 odd columns and even rows, counted from 0.

## Open questions and notes

- The Huffman tables are in the standard, which is free.

## Sources

- [ITU-T H.261](https://www.itu.int/rec/T-REC-H.261)
- [`h261dec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/h261dec.c)
