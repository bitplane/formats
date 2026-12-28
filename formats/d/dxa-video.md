---
id: dxa-video
name: "DXA film (The Feeble Files)"
also_known_as: ["Feeble Files DXA", "ScummVM DXA", "Epic video"]
kinds: ["video"]
extensions: ["dxa"]
mime_types: []
platforms: ["Amiga", "Classic Mac OS"]
developers: ["Adventure Soft"]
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
needs: ["date", "samples"]
---

# DXA film (The Feeble Files)

A film format with 256 colours, known from the adventure game The Feeble Files. The packing is done with zlib. ScummVM took the format over for other games too and added two better ways of packing.

## How to recognise it

The file begins with `DEXA`.

## Versions and variants

Methods 2 and 3 are simple. Methods 12 and 13 are called "ScummVM coding" in FFmpeg. ScummVM uses the format in its engines for The Feeble Files and for the two first Broken Sword games.

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts the films |
| [ScummVM](https://www.scummvm.org/) | plays them in the games |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`dxa.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/dxa.c) and [`dxa.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/dxa.c): reader of the file and of the pictures
- ScummVM, [`dxa_decoder.cpp`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/video/dxa_decoder.cpp): another reader

## Samples

None recorded yet.

## Original software

- [ScummVM Tools, `encode_dxa.cpp`](https://github.com/scummvm/scummvm-tools/blob/bb4c90c16c7ae7b081f5acdc11f7ff00819ff9ce/encode_dxa.cpp), the free program that packs films of games into DXA for ScummVM
- [The Feeble Files](https://archive.org/details/the-feeble-files-uk-1999-win), the edition for Windows of 1999. On [disc 1 of a PC edition](https://archive.org/details/gcdef) the films are Smacker files, not DXA

## Related formats

None known.

## Technical specification

From the sources of FFmpeg and ScummVM. Numbers have the high byte first.

### Head

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `DEXA` |
| 4 | 1 | flags |
| 5 | 2 | number of pictures |
| 7 | 4 | speed, a number with sign |
| 11 | 2 | width |
| 13 | 2 | height |

Speed: above 0 it is the time for a picture in thousandths of a second. Below 0, the number without its sign is the time in units of 1/100,000 second. 0 means 10 pictures in a second.

Flags: with 0x80 or 0x40 the file stores only half the height. With 0x80 ScummVM writes every second row black, with 0x40 it writes each row twice.

ScummVM has a part that isn't switched on for flag 0x01. In that case more parts follow the head, each with a name (4), a size (4) and data; a name of 0 ends them. `MAXD` holds the largest size of an unpacked picture.

After the head there can be `WAVE`, a size (4) and a whole WAV file of that size. In ScummVM, `NULL` can stand here instead. After that come the pictures.

### Pictures

| Name | Meaning |
|---|---|
| `NULL` | the picture stays as it is |
| `CMAP` | 256 colours with red, green and blue from 0 to 255. A `FRAM` or `NULL` follows for the same picture |
| `FRAM` | a method (1), a size (4) and that many bytes of data |

| Method | Meaning after unpacking with zlib |
|---|---|
| 2 | the pixels, row by row |
| 3 | the same, but each byte is combined with the last picture by exclusive or |
| 12 | codes for squares, everything in one row |
| 13 | codes for squares, in four parts |

### Method 13

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | size of the colours |
| 4 | 4 | size of the moves |
| 8 | 4 | size of the masks |
| 12 | width × height ÷ 16 | the codes, one byte for each square of 4 × 4 pixels |
| | | the colours |
| | | the moves |
| | | the masks |

The height is the stored one. Squares go from left to right and from the top down.

| Code | Colours | Masks | Meaning |
|---|---|---|---|
| 0 | | | the square stays as in the last picture |
| 1 | one for each bit that is 1 | 2 | the pixels with bit 1 get a new colour, the others stay. The highest bit is the first pixel |
| 2 | 1 | | the whole square has this colour |
| 3 | 16 | | the pixels |
| 4 | | | one byte from the moves: copy 4 × 4 pixels from the last picture |
| 8 | see below | 1 | four squares of 2 × 2 |
| 32 | 2 | 2 | one bit for each pixel chooses the colour |
| 33 | 3 | 4 | two bits for each pixel choose the colour |
| 34 | 4 | 4 | two bits for each pixel choose the colour |

With codes 32 to 34 the mask is one number with the high byte first, and the lowest bits belong to the first pixel.

A **move** has x in the upper 4 bits and y in the lower 4. The highest bit of each half is a minus sign, the other three are the size. So it goes from −7 to 7. It is counted from the place of the square.

**Code 8.** The mask byte has two bits for each small square, the highest first, in the order top left, top right, bottom left, bottom right. 0: stays. 1: one colour for all four pixels. 2: a move, copy 2 × 2 pixels from the last picture. 3: four colours follow.

### Method 12

In ScummVM there are no separate parts: the code of a square is followed at once by its mask, its move or its colours. The codes 0 to 4 are as above. In addition:

| Code | Meaning |
|---|---|
| 5 | the square stays as it is |
| 10–15 | like 1, but there is only one byte for the mask, as half of the bits are 0 |

The upper and lower half of that byte are moved to these places in the 16 bits. The rest is 0:

| Code | Upper half | Lower half |
|---|---|---|
| 10 | bits 7–4 | bits 3–0 |
| 11 | 15–12 | 3–0 |
| 12 | 15–12 | 11–8 |
| 13 | 15–12 | 7–4 |
| 14 | 11–8 | 3–0 |
| 15 | 11–8 | 7–4 |

## Open questions and notes

- FFmpeg reads method 12 in the same way as 13, with four parts. ScummVM reads it as one row. The two can't both be right.
- FFmpeg also has the methods 4 and 5: pixels that aren't packed, and 5 the same as 3. Method 4 isn't finished there, as it copies a field that was never filled. ScummVM doesn't know them.
- The platforms are those of the editions of The Feeble Files for which ScummVM has a rule of its own for the names of DXA films.
- FFmpeg takes only widths and heights that can be divided by 4.

## Sources

- Date: no source
- FFmpeg, [`dxa.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/dxa.c): the name of the game
- [`dxa.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/dxa.c)
- [`dxa_decoder.cpp`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/video/dxa_decoder.cpp)
- ScummVM, [`animation.cpp`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/engines/agos/animation.cpp): the films of the Amiga and Macintosh editions
