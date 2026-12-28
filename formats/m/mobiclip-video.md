---
id: mobiclip-video
name: "MobiClip film (MODS, MOFLEX)"
also_known_as: ["MOBI", "MODSN3", "MODSN2", "Actimagine video"]
kinds: ["video"]
extensions: ["mods", "moflex"]
mime_types: []
platforms: ["Nintendo DS", "Nintendo 3DS"]
developers: ["Actimagine"]
first_released: "<=2009"
date_basis: "sourced limit: the year of a game that has such films"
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

# MobiClip film (MODS, MOFLEX)

A packing for films in games of the Nintendo DS and 3DS. Files `.mods` belong to the DS and files `.moflex` to the 3DS. Both hold the same kind of pictures. An older packing by the same firm is on the page [VX video (Actimagine, Nintendo DS)](../n/nintendo-ds-vx.md).

## How to recognise it

- `.mods`: the letters `MODSN3` or `MODSN2`, then 10 and 0
- `.moflex`: the bytes 0x4C 0x32 at the start (`L2`)

## Versions and variants

- MODS with N2 and N3 in the name. FFmpeg reads only N3
- MOFLEX

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts MODSN3 and MOFLEX, MODS without sound |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`mods.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/mods.c), [`moflex.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/moflex.c) and [`mobiclip.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/mobiclip.c): readers for the two files and the packing
- PNGCrushCS, [notes on MODS](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Mods/SPEC.md) and [notes on MOFLEX](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Moflex/SPEC.md): description of the files, with the fields of sound

## Samples

- [Films from Shin Noukyou Iku DS](https://archive.org/details/spa_001_2.mods) (2009, Nintendo DS): `.mods` files

## Original software

- [Mobiclip encoder for the Nintendo 3DS](https://archive.org/details/mobiclip-video-encoder-software-for-3-ds.-7z) (Mobiclip, Windows): writes `.moflex` files
- [libMobiclip 1.2.2](https://archive.org/details/libMobiclip) (Mobiclip, September 2010, Windows): encoder for the Nintendo DS

None of them was opened for this page.

## Related formats

- [VX video (Actimagine, Nintendo DS)](../n/nintendo-ds-vx.md): the older packing for the DS

## Technical specification

### MODS

Numbers have the low byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 8 | `MODSN3` or `MODSN2`, 10, 0 |
| 8 | 4 | number of pictures |
| 12 | 4 | width |
| 16 | 4 | height |
| 20 | 4 | pictures in a second × 2^24 |
| 24 | 2 | sound: 0 none, 1 SX, 2 FastAudio, 3 IMA ADPCM, 4 plain with 16 bits |
| 26 | 2 | channels |
| 28 | 4 | samples in a second |
| 32 | 4 | size of the largest record |
| 36 | 4 | place of the tables for the sound SX, or 0 |
| 40 | 4 | place of the list of key pictures |
| 44 | 4 | number of key pictures |

The list has the number of the picture (4) and the place of its record (4) for each key picture. The first entry tells where the records begin. They reach to the list.

A record has a number of 4 bytes. Its upper 18 bits are the size of the data that follows, its lower 14 bits the number of pieces of sound in it. The sound comes after the bits of the picture in the same data.

### MOFLEX

Numbers have the high byte first. The file is a row of blocks. A block can start with a head:

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 2 | 0x4C32 |
| 2 | 2 | check number |
| 4 | 8 | time |
| 12 | 2 | size of the blocks − 1 |
| 14 | | descriptions of the streams |

A description has a kind, a size and data. Kind and size are numbers with 7 bits in each byte, highest first. The highest bit of a byte tells that another one follows. Kind 0 ends the list.

| Kind | Data |
| --- | --- |
| 1, 3 | pictures: number of the stream (1), packing (1), 0 is MobiClip, pictures in a second as a fraction (2, 2), width (2), height (2), then 2 bytes (kind 1) or 3 bytes (kind 3) |
| 2 | sound: number (1), packing (1), 0 FastAudio, 1 IMA ADPCM, 2 plain, samples in a second − 1 (3), channels − 1 (1) |
| 4 | times: number (1), 1 byte |

After the head, or at once if there is none, comes a byte of flags. If bit 1 is set, 2 more bytes follow. Then come pieces until a byte 0 or the end of the block. If bit 0 of the flags is 0, the next block starts at the full size of this one. Otherwise it follows at once.

A piece starts with bits, highest first. A **length** n is written as n − 1 times 0 and a 1.

- a length n and n bits: the number of the stream
- 1 bit: is this the last piece of a picture or of a packet of sound?
- if so: a length n, n bits, 1 bit, a length n and 26 + 2 × n bits. These are the kind of picture and the time
- 13 bits: size of the data − 1

The data starts at the next whole byte. The pieces of a stream are put together up to the one marked as the last.

### Pictures

Width and height are multiples of 16. The data is read as numbers of 2 bytes, low byte first, each from the highest bit to the lowest. The packing looks much like H.264: parts of 16 × 16 pixels with squares of 8 × 8 or 4 × 4, brightness with full size and two colour planes with half the size.

**Start of a picture:**

- 1 bit. 1 is a key picture. Then come 1 bit m, 1 bit t that chooses one of two code tables, and 6 bits for the factor q
- 0 is a picture with changes. A signed exp-Golomb number is added to q, m stays and t is 0

q has to be from 12 to 161. With m = 0 the colours are Y, Co and Cg (YCgCo, with Co first), with m = 1 they are Y, Cb and Cr. The key picture sets m for all pictures up to the next one.

**Part of a key picture:** a bit p. Then an exp-Golomb number picks 6 flags from a table: four for the squares of brightness and two for the colours. A flag tells if the square has numbers.

- p = 1: each square has its own way of prediction. The expected way is the smaller one of those to the left and above (3 if there is none). A bit 1 takes it. Otherwise 3 bits give another way, and it goes up by 1 if it isn't below the expected one
- p = 0: 3 bits give one way for all four squares. The way 2 is worked out for the 16 × 16 pixels at once

For the two colours 3 more bits give one way. A square with numbers begins with an exp-Golomb number. 0 is one square of 8 × 8, others pick from a table which of its four squares of 4 × 4 have numbers.

| Way | Prediction from the pixels around the square |
| --- | --- |
| 0 | from above |
| 1 | from the left |
| 2 | a sloping surface between the edges, with a signed exp-Golomb number for its corner |
| 3 | mean of the pixels above and to the left, 128 in the top left corner of the picture |
| 4 to 8 | five slanting directions |

**Part of a picture with changes:** a code from 0 to 9.

| Code | Meaning |
| --- | --- |
| 0 | copy from the last picture with the expected vector |
| 1 to 5 | copy from the picture 1 to 5 before this one. Two signed exp-Golomb numbers are added to the expected vector |
| 6 | part as in a key picture with p = 0 |
| 7 | the same with p = 1 |
| 8 | cut into an upper and a lower half. A code follows for each |
| 9 | cut into a left and a right half. A code follows for each |

Halves can be cut again, down to 2 pixels. The code tables depend on the size of the piece and on m. The expected vector is the middle one of those of the parts to the left, above and to the upper right, x and y each by itself. Vectors count half pixels. A half pixel is the sum of two pixels, each halved and rounded down first. Between four pixels this is done in pairs, and the two sums are halved and added. For the colours the vector is halved and rounded down. After a copy, an exp-Golomb number picks the 6 flags from a second table, and the squares with numbers are added.

**Numbers of a square.** A code gives level, run and whether it is the last. Then:

- level isn't 0: 1 bit for the sign
- level is 0 and the next bit is 0: another code follows. A value from a table is added to its level, then the sign
- level is 0 and the next bits are 1 0: another code. A value from a table is added to its run, then the sign
- level is 0 and the next bits are 1 1: last (1 bit), run (6 bits), level (12 bits, signed)

The levels are placed in zigzag order and multiplied by a factor from a table for q mod 6, shifted to the left by q / 6 (squares of 4 × 4) or by q / 6 − 2 (8 × 8). The transform is that of H.264 with sums and shifts, and a final shift by 6. The result is added to the prediction.

All tables are in the source of FFmpeg.

## Open questions and notes

- FFmpeg skips the sound in MODS. The notes of PNGCrushCS say how to find it: at (bits used + 15) / 16 × 2 bytes, 4 more in a key picture of N3.
- The sound packings aren't described here.

## Sources

- Date: [archive.org](https://archive.org/details/spa_001_2.mods) has `.mods` files from a Nintendo DS game of 2009
- [`mods.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/mods.c)
- [`moflex.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/moflex.c)
- [`mobiclip.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/mobiclip.c)
- [notes on MODS](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Mods/SPEC.md)
- [notes on MOFLEX](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Moflex/SPEC.md)
