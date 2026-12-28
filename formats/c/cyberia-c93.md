---
id: cyberia-c93
name: "Cyberia film (C93)"
also_known_as: ["Interplay C93"]
kinds: ["video"]
extensions: ["c93"]
mime_types: []
platforms: ["DOS"]
developers: ["Xatrix Entertainment", "Interplay"]
first_released: "<=1994"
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

# Cyberia film (C93)

The films of the game Cyberia. Each picture has 320 × 192 pixels in 256 colours and is built from squares of 8 × 8 pixels.

## How to recognise it

The file has no signature. FFmpeg looks at the first four entries of the list in front: the first begins at block 1, each further one begins where the last one ends, and neither the length nor the number of pictures is 0.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts the films |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`c93.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/c93.c): reader of the file
- FFmpeg, [`c93.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/c93.c): the packing of the pictures

## Samples

- [Cyberia](https://archive.org/details/Cyberia_-_Project_Description_1994_Interplay_OEM): `INTRO1.C93`, `CHARLIE.C93`, `GOTHIC.C93` and `ICE.C93` of 7 February 1995, and others (not opened)

## Original software

- [Cyberia](https://archive.org/details/Cyberia_-_Project_Description_1994_Interplay_OEM), Xatrix and Interplay, a CD sold with hardware, with files of February 1995, for DOS
- [Cyberia 1.86](https://archive.org/details/cyberia-us-1994-dos-1.86), 1994, American edition, for DOS

None of them was opened for this page.

## Related formats

None known.

## Technical specification

From the source of FFmpeg. Numbers have the low byte first.

The size is always 320 × 192. There are 12.5 pictures in a second. A pixel is 5 wide for every 6 it is high.

### List of parts

The file is divided into blocks of 2048 bytes. The first block is a list of 512 entries:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | first block of the part |
| 2 | 1 | length of the part in blocks |
| 3 | 1 | number of pictures in the part, at most 32 |

An entry with length 0 ends the list.

### Parts

A part begins with 32 numbers of 4 bytes: the places of its pictures, counted from the start of the part. At each place there is:

| Size | Meaning |
|---|---|
| 2 | size of the picture |
| | the picture |
| 2 | size of the palette: 0 or 768 |
| 0 or 768 | 256 colours: red, green and blue from 0 to 255 |
| 2 | size of the sound |
| | the sound |

The sound counts only if its size is over 42. It is a Creative Voice file (VOC): first the 26 bytes of its head, then its blocks.

### Pictures

The squares of 8 × 8 pixels go from left to right and from the top down. Each has a kind of 4 bits. Two kinds are in one byte, the lower half first. The byte is taken from the data at the time when the first of the two is needed. FFmpeg takes a new byte whenever what is left of the last one is 0, so a kind of 0 can't be used.

Where a square is made of quarters of 4 × 4 pixels, they go top left, top right, bottom left, bottom right, each with its own data.

| Kind | Data | Meaning |
|---|---|---|
| 2 | 2 bytes | copy 8 × 8 pixels from the last picture |
| 6 | 2 bytes for each quarter | copy 4 × 4 pixels from the last picture |
| 7 | 2 bytes for each quarter | copy 4 × 4 pixels from this picture |
| 8 | 2 colours, 8 bytes | one byte for each row, one bit for each pixel |
| 10 | for each quarter 2 colours, 2 bytes | one bit for each pixel |
| 11 | for each quarter 4 colours, 2 bytes | see below |
| 13 | for each quarter 4 colours, 4 bytes | two bits for each pixel |
| 14 | none | nothing is written |
| 15 | 64 bytes | the pixels, row by row |

**Copies.** The number is the place in the picture: row × 320 + column. If the square goes past the right edge, it goes on at the left edge of the same rows.

**Bits.** The lowest bit is the leftmost pixel. In the quarters, the 16 or 32 bits run through all four rows, and the lowest ones belong to the first row. 0 is the first colour.

**Kind 11.** Bit 0 means one of the colours 0 and 3: 0 in the first two rows, 3 in the last two. Bit 1 means one of the colours 1 and 2: 1 in the left two pixels of the row, 2 in the right two.

**Kind 14.** FFmpeg keeps two pictures and uses them in turn, so the square shows what it had two pictures ago.

## Open questions and notes

This rests on one reader. No search for a second one was made.

## Sources

- Date: <https://en.wikipedia.org/wiki/Cyberia_(video_game)>
- [`c93.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/c93.c)
- [`c93.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/c93.c)
