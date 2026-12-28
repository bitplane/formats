---
id: wing-commander-3-mve
name: "Wing Commander III film (MVE)"
also_known_as: ["WC3 MVE", "Origin MVE"]
kinds: ["video"]
extensions: ["mve"]
mime_types: []
platforms: ["DOS", "Classic Mac OS"]
developers: ["Origin Systems"]
first_released: "1994"
date_basis: "sourced: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "documentation"]
---

# Wing Commander III film (MVE)

The films of Wing Commander III. An IFF-like file holds all palettes at the start, then scenes with pictures in 256 colours, sound and subtitles in three languages. It is not related to [Interplay film (MVE)](../i/interplay-mve.md), which has the same ending.

## How to recognise it

`FORM` at the start and `MOVE` at offset 8.

## Versions and variants

- The later packing of Origin Systems is on [Origin Xan film packing (Xxan)](../o/origin-xan.md)

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`wc3movie.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/wc3movie.c) and [`xan.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/xan.c): reader

## Samples

None recorded yet.

## Original software

- [Wing Commander III: Heart of the Tiger](https://archive.org/details/WingCommanderIIIHeartOfTheTigerUSAEnFrDe), Origin Systems, 1994, DOS, images of the four discs
- [Wing Commander III, demo](https://archive.org/details/WingCommanderIIIHeartoftheTiger_1020), 1994, DOS. No MVE file is in its list

## Related formats

- [Wing Commander shape](../w/wing-commander-shape.md): still pictures of the older games

## Technical specification

The file is made of blocks: a name of 4 letters, a size of 4 bytes with the high byte first, and the data. After an odd size there is one more byte. The file starts with `FORM`, a size, and `MOVE`. Other numbers have the low byte first unless it says otherwise.

**Blocks at the start**

| Name | Data |
| --- | --- |
| `_PC_` | 12 bytes, with the number of palettes. The reader skips them |
| `SOND` | unknown |
| `BNAM` | name of the film |
| `SIZE` | width (4) and height (4). Without this block it is 320 × 165 |
| `PALT` | a palette, 768 bytes. They are counted from 0 in the order of the file |
| `INDX` | places in the file, not needed |

**Blocks of the film**

| Name | Data |
| --- | --- |
| `BRCH` | start of a part of the film. The first one ends the blocks at the start |
| `SHOT` | number of the palette for the next pictures (4) |
| `VGA ` | a picture |
| `AUDI` | sound: 22,050 samples in a second, 16 bits, one channel, not packed |
| `TEXT` | subtitles: three texts, each with a byte for its size and a 0 at the end. English, German, French |

There are 15 frames in a second.

**Palette.** The game doesn't use the colours as they are. Each byte of the palette is turned left by 2 bits, then made brighter: 256 × (value / 256) to the power of 0.8, rounded, and at most 253.

**Picture**

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 2 | place of the codes |
| 2 | 2 | place of the long lengths |
| 4 | 2 | place of the vectors |
| 6 | 2 | place of the new pixels |

The places count from the start of the block's data.

**Codes.** They are packed with a tree:

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 1 | number n of forks |
| 1 | n | for each fork the way for bit 0 |
| 1 + n | n | for each fork the way for bit 1 |
| 1 + 2 × n | | bits, the lowest bit of each byte first |

A way below 22 is a code, and the next one starts again at the top. 22 is the end of the codes. Above 22 it is the fork with the number way − 23. The top is the last fork, n − 1.

**New pixels.** The first byte tells how they are stored. 2: packed as below. Anything else: plain, 1 byte each.

Packed data is a chain of commands. "Take" means bytes that follow in the data, "copy" means bytes already unpacked, starting at the given distance back from the end. Bytes b1, b2 and b3 come after the command c, before the bytes to take.

| Command | Take | Copy | Distance |
| --- | --- | --- | --- |
| 0x00–0x7F | c & 3 | ((c & 0x1C) / 4) + 3 | (c & 0x60) × 8 + b1 + 1 |
| 0x80–0xBF | b1 / 64 | (c & 0x3F) + 4 | (b1 & 0x3F) × 256 + b2 + 1 |
| 0xC0–0xDF | c & 3 | (c & 0x0C) × 64 + b3 + 5 | (c & 0x10) × 4096 + b1 × 256 + b2 + 1 |
| 0xE0–0xFB | (c & 0x1F) × 4 + 4 | 0 | |
| 0xFC–0xFF | c & 3 | 0 | this is the last command |

A copy can overlap the end and then repeats bytes.

**Building the picture.** The codes run over all pixels, row by row from the top left, and go on in the next row at the right edge. There is a switch, off at the start.

| Code | Meaning |
| --- | --- |
| 0 | turn the switch, nothing else |
| 1–8 | length 1 to 8 |
| 9 | length in 1 byte |
| 10 | length in 2 bytes |
| 11 | length in 3 bytes |
| 12–18 | length 2 to 8, with a vector |
| 19, 20, 21 | length in 1, 2 or 3 bytes, with a vector |

The lengths in bytes come from the long lengths, the high byte first.

- Codes 1 to 11 turn the switch first. If it is now on, that many pixels stay as in the last picture. If it is off, they are new pixels.
- Codes 12 to 21 copy pixels from the last picture, moved by a byte from the vectors: x in the upper half and y in the lower half, both signed from −8 to 7. Afterwards the switch is off.

The rows of a copy go on at the right edge in the last picture too.

## Open questions and notes

- This rests on one reader. No search for a second one was made.

## Sources

- Date: <https://en.wikipedia.org/wiki/Wing_Commander_III:_Heart_of_the_Tiger>
- [`wc3movie.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/wc3movie.c)
- [`xan.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/xan.c)
