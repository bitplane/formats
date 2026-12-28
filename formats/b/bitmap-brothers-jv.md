---
id: bitmap-brothers-jv
name: "Bitmap Brothers film (JV)"
also_known_as: ["JV"]
kinds: ["video"]
extensions: ["jv"]
mime_types: []
platforms: ["DOS"]
developers: ["The Bitmap Brothers"]
first_released: "1995"
date_basis: "sourced limit: the date in the signature"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# Bitmap Brothers film (JV)

The film format of The Bitmap Brothers, with 256 colours and 8-bit sound. Its author, John M Phillips, is named in every file.

## How to recognise it

The file begins with `JV`. From offset 4 on stands ` Compression by John M Phillips Copyright (C) 1995 The Bitmap Brothers Ltd.`, with a space in front.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts the films |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`jvdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/jvdec.c): reader of the file
- FFmpeg, [`jvdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/jvdec.c): the packing of the pictures

## Samples

- [Z](https://archive.org/details/z_20240718): the folder `CUTS` of `Z.ISO` holds films of this kind, such as `E_ALOST1.JV` of 26 March 1996 (not opened)

## Original software

- [Z](https://archive.org/details/z_20240718), The Bitmap Brothers, 1996, for DOS
- [Z, demo](https://archive.org/details/Z_1020), 1996

None of them was opened for this page.

## Related formats

None known.

## Technical specification

From the source of FFmpeg. Numbers have the low byte first.

### Head

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | `JV` |
| 2 | 2 | not known |
| 4 | 75 | the text above |
| 79 | 1 | not known |
| 80 | 2, 2 | width, height. Both can be divided by 8 |
| 84 | 2 | number of frames |
| 86 | 2 | time for a frame in thousandths of a second |
| 88 | 4 | not known |
| 92 | 2 | sound samples in a second |
| 94 | 10 | not known |
| 104 | 16 for each frame | list of the frames |

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | size of the whole frame |
| 4 | 4 | size of the sound |
| 8 | 4 | size of the picture |
| 12 | 1 | not 0: the frame has a palette |
| 13 | 1 | not known, 0 |
| 14 | 1 | kind of the picture |
| 15 | 1 | not known |

The frames follow right after the list. Each has the sound (one channel, 8 bits, unsigned), the picture, the palette (768 bytes: red, green and blue, each from 0 to 63) and bytes to fill it up to its whole size.

### Pictures

If the size of the picture is 0, it stays as it is. Kind 2 fills the field with the colour in its first byte. With kinds 0 and 1 the picture is packed in squares of 8 × 8 pixels, from left to right and from the top down. FFmpeg treats both the same, but starts playing only at pictures that aren't of kind 1, so kind 1 must need the one before.

The data is one row of bits, the highest bit of each byte first; colours are 8 bits in the middle of this row. Each square has 2 bits:

| Bits | Meaning |
|---|---|
| 0 | the square stays as it is |
| 1 | one colour for the whole square |
| 2 | two colours, then one bit for each pixel. 0 is the first colour |
| 3 | divided into four, top left, top right, bottom left, bottom right, each with 2 bits of its own |

The parts of 4 × 4 pixels have the same four kinds. The parts of 2 × 2 pixels do too, but there kind 3 is four plain pixels.

**Order of the bits for kind 2.** In each row from left to right. The order of the rows depends on the size:

- 8 × 8: from the bottom row up
- 4 × 4: the third row, the fourth, the first, the second
- 2 × 2: from the top down

## Open questions and notes

This rests on one reader. No search for a second one was made.

## Sources

- FFmpeg, [`jvdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/jvdec.c): the text with maker and year
- [`jvdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/jvdec.c)
