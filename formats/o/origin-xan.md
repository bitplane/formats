---
id: origin-xan
name: "Origin Xan film packing (Xxan)"
also_known_as: ["Xxan", "Xan", "Wing Commander IV video"]
kinds: ["video"]
extensions: ["avi"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Origin Systems"]
first_released: "<=1996"
date_basis: "sourced limit: the date of files on the disc of Crusader: No Regret"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "documentation"]
---

# Origin Xan film packing (Xxan)

A packing for films in true colour by Origin Systems, used in AVI files with the name `Xxan`. ScummVM needs it for the films of Crusader: No Regret, and FFmpeg calls it the one of Wing Commander IV. Brightness is stored for every second pixel and the pixels between are the mean of their neighbours.

## How to recognise it

The packing has the name `Xxan` in the AVI file. Each frame starts with the number 0 or 1 (4 bytes).

## Versions and variants

- Frame of kind 0: a whole picture
- Frame of kind 1: changes to the last picture
- The older packing with 256 colours is on [Wing Commander III film (MVE)](../w/wing-commander-3-mve.md)

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts it |
| [ScummVM](https://www.scummvm.org/) | plays it in the game |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`xxan.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/xxan.c): reader
- ScummVM, [`xan.cpp`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/image/codecs/xan.cpp): another reader, made after that of FFmpeg

## Samples

- [Crusader: No Regret, German disc](https://archive.org/details/Crusader_-_No_Regret_1996_Origin_DE): AVI films such as `FLICS/01A.AVI` and `FLICS/01B.AVI`

## Original software

- [Crusader: No Regret](https://archive.org/details/Crusader_-_No_Regret_1996_Origin_DE) (Origin, 1996, DOS): German disc
- [Crusader: No Regret 1.06](https://archive.org/details/crusader-no-regret-us-1996-dos-1.06) (Origin, 1996, DOS), American
- [Wing Commander IV](https://archive.org/details/Wing_Commander_IV_-_The_Price_of_Freedom_1995_Electronic_Arts_-_Origin) (Origin, 1995): six CDs
- [Wing Commander IV, DVD](https://archive.org/details/origen-wing-commander-iv-the-price-of-freedom-side-b) (Origin, 1997): side B
- [Wing Commander IV, demo](https://archive.org/details/WingCommanderIVThePriceofFreedom_1020) (Origin)

Which editions of Wing Commander IV have films of this kind isn't known.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. The width must be even. The AVI file can hold the blocks `_PC_` and `SHOT` too, which ScummVM skips.

**Frame**

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | kind, 0 or 1 |
| 4 | 4 | place of the colour. 0: the colour stays as it was |
| 8 | 4 | place of the correction. 0: none |
| 12 | 4 | only in kind 1: place of a second correction |
| 12 or 16 | | brightness |

Counted from the start of the frame, a correction starts at place + 8 and the colour at place + 4.

**Brightness.** One number for every second pixel, packed with a tree:

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 1 | number n of forks |
| 1 | 1 | end mark e |
| 2 | 2 × n | for each fork the way for bit 0 and the way for bit 1, 1 byte each |
| 2 + 2 × n | | bits, the highest bit of each byte first |

A way below e is a number, and the next one starts again at the top. e is the end. Above e it is the fork with the number way − e − 1. The top is the last fork, n − 1. There are width × height / 2 numbers, those of a row one after the other, and the rows from top to bottom.

The result is a brightness L from 0 to 63 for each pixel, which is kept for the next frame.

**Kind 0.** Each number d is added to a value from 0 to 31, and only the low 5 bits are kept:

1. First row: the value of pixel 0 is d itself. That of each further even pixel is the value of the even pixel to the left + d.
2. Other rows: the value of each even pixel is half of L of the pixel above + d.
3. For even pixels L is 2 × the value. For an odd pixel it is the sum of the values left and right of it. The last pixel of a row has 2 × the value left of it.

**Kind 1.** For each even pixel L = (L + 2 × d) & 63. For each odd pixel L is half of the sum of L left and right of it, rounded down. The last pixel of a row has the same L as the one left of it.

**Correction.** It is packed with the commands described on [Wing Commander III film (MVE)](../w/wing-commander-3-mve.md) and gives a byte c for each odd pixel, row by row: L = (L + 2 × c) & 63. The second correction of kind 1 works the same way and is added together with the first one. If there is less data, the other pixels stay. The very last pixel is never corrected.

For the screen L is stretched to 8 bits.

**Colour**

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 2 | 1: one number for each 2 × 2 pixels, 0: one for each 4 × 4 pixels |
| 2 | 2 | number n of colours |
| 4 | 2 × n | colours |
| | | numbers, packed with the same commands |

The numbers have 1 byte each and go row by row. 0 means that the colour of this place stays as it was. 1 is the first colour in the table. If the data ends early, the rest stays.

A colour is a number of 2 bytes. Bits 6 to 10 are U, bits 11 to 15 are V, and the low 6 bits aren't used. Each value of 5 bits is stretched to 8 bits as value × 8 + value / 4. U and V are the usual colour differences of video with 128 as the middle.

## Open questions and notes

- ScummVM reads the two bytes of a colour as U and V of 8 bits for the AVI files of Crusader, and the form above only in a mode for Wing Commander IV that isn't switched on.
- FFmpeg does not read the corrections of kind 1.
- Stretching L to 8 bits: FFmpeg takes L × 4 + L / 8, ScummVM L × 4 + L / 16.
- For the length of the second correction ScummVM tests that of the first one, which looks like a slip.

## Sources

- Date: the file list of [Crusader: No Regret](https://archive.org/details/Crusader_-_No_Regret_1996_Origin_DE) gives July 1996 for the films. The packing may be older
- [`xxan.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/xxan.c)
- [`xan.cpp`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/image/codecs/xan.cpp)
