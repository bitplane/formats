---
id: dnxhd
name: "Avid DNxHD and DNxHR"
also_known_as: ["DNxHD", "DNxHR", "VC-3", "SMPTE 2019-1"]
kinds: ["video"]
extensions: ["dnxhd", "dnxhr"]
mime_types: []
platforms: ["any"]
developers: ["Avid", "SMPTE"]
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
needs: ["date"]
---

# Avid DNxHD and DNxHR

A packing for cutting films. Each picture stands alone and has a fixed size, so it can be found and changed quickly. It is stored in MXF or QuickTime files, or as a row of pictures alone. The standard is SMPTE ST 2019-1 (VC-3).

## How to recognise it

0, 0, 2, 0x80 and 1 at the start (DNxHR: another size of the head and 3), and a number from 1235 to 1274 at 0x28.

## Versions and variants

- DNxHD: fixed sizes for HD, numbers 1235 to 1260
- DNxHR: any size, numbers 1270 to 1274

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays, converts and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`dnxhddec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/dnxhddec.c) and [`dnxhddata.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/dnxhddata.c): reader and tables

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Material eXchange Format (MXF)](../m/material-exchange-format.md) and [QuickTime movie (MOV)](../q/quicktime-movie.md) are the usual files around it
- [Apple ProRes](../p/prores-video.md), a code for the same purpose

## Technical specification

Numbers have the high byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 5 | size of the head (4: 0x280 in DNxHD), version |
| 5 | 1 | bit 1 half pictures, bit 0 second half |
| 6 | 1 | bit 5: squares of whole and half pictures are mixed |
| 7 | 1 | bit 0 transparency, bit 1 its kind |
| 0x18 | 2 | height |
| 0x1A | 2 | width |
| 0x21 | 1 | upper 3 bits: 1 8 bits, 2 10 bits, 3 12 bits |
| 0x28 | 4 | number of the kind. It sets the tables and in DNxHD the size |
| 0x2C | 1 | bit 0 red, green and blue, bits 1 and 2 colour space, bit 6 full colours (4:4:4) |
| 0x16C | 2 | number of rows of squares n |
| 0x170 | 4 × n | place of each row, counted from the start of the data |

The data starts at 0x280, or in DNxHR with more than 68 rows at 0x170 + 4 × n.

**Row** of squares of 16 × 16. The first values of the blocks start anew in each row at half of the range. A **square** has the quantizer q (11 bits, or a bit for half pictures and 10 bits), a bit, and 8 blocks (Y Y Cb Cr, Y Y Cb Cr: upper half, lower half) or 12 blocks with full colours.

**Block:** a Huffman code for the length of the difference of the first value, then the difference as in JPEG. Then codes for the others, up to the code for the end: each gives a size and flags, then follows the sign (1 bit). Flag 1: more bits (4 at 8 bits, 6 at others) are added above the lower 7 bits. Flag 2: a code for a run of zeros follows. Values go in the zigzag of JPEG and are multiplied by q and by the weights of the kind.

## Open questions and notes

- The standard is SMPTE ST 2019-1 (VC-3), sold by [SMPTE](https://www.smpte.org/standards). It wasn't opened for this page: the facts come from the sources below.
- The tables for each kind are in FFmpeg's `dnxhddata.c`.

## Sources

- Date: no source
- [`dnxhddec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/dnxhddec.c)
- [`dnxhddata.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/dnxhddata.c)
