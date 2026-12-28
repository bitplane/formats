---
id: dreamforge-dfa
name: "DreamForge film (DFA)"
also_known_as: ["Chronomaster DFA"]
kinds: ["video"]
extensions: ["dfa"]
mime_types: []
platforms: ["DOS"]
developers: ["DreamForge Intertainment"]
first_released: "<=1995"
date_basis: "sourced limit: the year of the game"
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

# DreamForge film (DFA)

The films of the game Chronomaster. They have 256 colours and no sound. A picture can be packed in one of seven ways.

## How to recognise it

The file begins with `DFIA`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts the films |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`dfa.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/dfa.c): reader of the file
- FFmpeg, [`dfa.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/dfa.c): the ways of packing

## Samples

- [Chronomaster, demo](https://archive.org/details/Chronomaster_demo): `0000.DFA` to `0008.DFA` of May to July 1995 (not opened)

## Original software

- [Chronomaster](https://archive.org/details/chronomaster), DreamForge, 1995, for DOS
- [Chronomaster, demo](https://archive.org/details/Chronomaster_demo), 1995, for DOS

## Related formats

None known.

## Technical specification

From the source of FFmpeg. Numbers have the low byte first.

### Head

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `DFIA` |
| 4 | 2 | version |
| 6 | 2 | number of pictures |
| 8 | 2 | width |
| 10 | 2 | height |
| 12 | 4 | time for a picture in thousandths of a second. 0 means 100 |
| 16 | 4 | usually 0x80, the size of the head |
| 20 | 108 | not used by the reader |

In version 0x100 a pixel is twice as wide as high, and the pixels are stored in another order, see the end.

### Pictures

From offset 128 on, each picture is a row of parts. A part has a head of 12 bytes: a name (4), the size of the data (4) and the kind (4). The reader goes by the kind. A part named `EOFR` with kind 0 ends the picture.

| Kind | Name in the reader | Meaning |
|---|---|---|
| 1 | | palette: red, green and blue, each from 0 to 63, starting with colour 0 |
| 2 | COPY | plain pixels |
| 3 | TSW1 | see below |
| 4 | BDLT | see below |
| 5 | WDLT | see below |
| 6 | TDLT | see below |
| 7 | DSW1 | see below |
| 8 | BLCK | the whole field becomes 0 |
| 9 | DDS1 | see below |

All ways write into the field of the last picture. In most of them the field is one long line of pixels, row after row.

**TSW1.** A number of steps (4) and a start place in the field (4). Then come the steps. Before each 16 steps there is a number of 2 bytes with one bit for each step, the lowest bit first:

- 0: two pixels follow
- 1: a number of 2 bytes follows. Copy ((number >> 13) + 2) × 2 pixels from the place that lies (number & 0x1FFF) × 2 before the current one

If both numbers in front are such that there are no steps and the start place is the end of the field, the picture stays as it is.

**DSW1.** A number of steps (2). Flags as in TSW1, but a step can need two bits:

- 1: copy as in TSW1
- 0, then 1: a number of 2 bytes follows; that many pixels stay as they are
- 0, then 0: two pixels follow

A new number with 16 bits is read when the bits have run out before a step. The two bits of a step always stand in the same number.

**DDS1.** Like DSW1, but every value makes a square of 2 × 2 pixels:

- 1: a number of 2 bytes follows. (number >> 13) + 2 times two squares are made. The colour of a square is that of the pixel (number & 0x1FFF) × 4 before the current place
- 0, then 1: a number of 2 bytes follows. Go on by twice as many pixels
- 0, then 0: two bytes follow, one colour for each of two squares

The squares fill the current row and the one below. The number of pixels in a row isn't looked at, so the data itself has to skip the second row.

**BDLT.** First row (2), number of rows (2). For each row there is the number of steps (1), and for each step the number of pixels to skip (1) and a signed count (1). A count from 0 up means that so many pixels follow. A count below 0 means that one byte follows, which is written −count times.

**WDLT.** Number of rows (2). For each row numbers of 2 bytes are read:

- both top bits set: go down by 65536 − number rows, and read another number
- only the top bit set: the low byte is written into the last pixel of the row, and another number is read
- otherwise it is the number of steps in the row

Each step has the number of pixels to skip (1) and a signed count (1). A count from 0 up means that count × 2 pixels follow. A count below 0 means that two pixels follow, and the pair is written −count times.

**TDLT.** Number of steps (4). Each step has a count (1) and a skip (1). First skip × 2 pixels stay as they are, then count × 2 pixels follow.

### Version 0x100

After unpacking, the pixels are in the order of a VGA card in a mode with four planes. The unpacked field consists of rows of `width` bytes. For row *y* of the picture take the bytes from (y ÷ 4) × width + (y mod 4) × (width ÷ 4) on. Pixel 4 × j + k stands at that place + j + k × (height ÷ 4) × width.

## Open questions and notes

In DDS1 the reader refuses a skip that is *smaller* than the pixels already written, and lets larger ones pass. This looks like a slip.

This rests on one reader. No search for a second one was made.

## Sources

- Date: <https://en.wikipedia.org/wiki/Chronomaster>
- [`dfa.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/dfa.c)
- [`dfa.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/dfa.c)
