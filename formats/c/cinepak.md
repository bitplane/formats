---
id: cinepak
name: "Cinepak"
also_known_as: ["CVID", "Cinepak for Sega"]
kinds: ["video"]
extensions: []
mime_types: []
platforms: ["Classic Mac OS", "Windows", "Sega Saturn", "Sega CD", "3DO"]
developers: ["SuperMac Technologies"]
first_released: "1991"
date_basis: "sourced: released with the Video Spigot"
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

# Cinepak

A packing for films from the time of the first CD-ROM drives. Every picture is put together from small tiles of 2 × 2 pixels that lie in two code books. It is easy to unpack and was used in QuickTime, in AVI and in the films of many games.

## How to recognise it

Cinepak has no file of its own. In QuickTime, AVI and [Sega FILM (CPK)](../s/sega-film.md) it has the name `cvid`. The size of the frame at offset 1 can be checked.

## Versions and variants

- With 6 bytes for each tile: in colour
- With 4 bytes for each tile: in grey, or with numbers of colours in a palette
- In the films of Sega there are 2 more bytes after the head of the frame, in two known files 6

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays, converts and writes it |
| [ScummVM](https://www.scummvm.org/) | plays it in games |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`cinepak.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/cinepak.c): reader
- ScummVM, [`cinepak.cpp`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/image/codecs/cinepak.cpp): another reader

## Samples

- [FFmpeg's samples](http://samples.ffmpeg.org/V-codecs/CVID/): films in AVI and MOV, for example `lisa.avi`, `handss.avi` and `coke_maxquiz.mov` (not opened)

## Original software

- [Cinepak Codec 1.10.0.11](https://archive.org/details/cinepakcodec1.10.0.11_20231027), Radius, 1995, for Windows
- [Cinepak Pro, demo](https://archive.org/details/cinepak-pro-qtx-demo), December 2001, for QuickTime
- [Video for Windows 1.1e](https://archive.org/details/VFW11E), Microsoft, 1994, which holds Cinepak (`ICCVID.DR_`)
- [QuickTime 2.0, beta](https://archive.org/details/QuickTime20Beta), Apple, 1994. Whether it holds Cinepak was not checked

None of them was opened for this page.

## Related formats

- [Sega FILM (CPK)](../s/sega-film.md): films with this packing on the Sega Saturn
- [Intel Indeo 3](../i/indeo-3.md): a rival of the time

## Technical specification

Numbers have the high byte first.

**Head of a frame**

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 1 | flags. Bit 0: see code books |
| 1 | 3 | size of the frame, this head included |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | 2 | number of strips |

**Films of Sega.** If the size in the head isn't the size of the frame in the file, and that size is no multiple of it, FFmpeg skips 2 bytes after the head, or 6 if they are `FE 00 00 06 00 00`. It decides this once, at the first frame.

**Strips.** A strip is as wide as the picture and lies below the one before.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 1 | 0x10 in a key picture, else 0x11 |
| 1 | 3 | size of the strip, this head included |
| 4 | 2 | first row |
| 6 | 2 | first column |
| 8 | 2 | row after the last |
| 10 | 2 | column after the last |

If the first row is 0, the strip starts where the last one ended, and the number at 8 is its height.

**Code books.** Every strip has two books of 256 tiles, called V1 and V4, which it keeps for the next frame. If bit 0 of the flags is 0, each strip but the first starts with a copy of both books of the strip before it, as they are at the end of that strip. If it is 1, the strip goes on with its own books from the last frame.

A strip is made of parts: a byte for the kind, the size with these 4 bytes (3 bytes), and the data.

| Kind | Meaning |
| --- | --- |
| 0x20, 0x21, 0x24, 0x25 | tiles of the book V4 |
| 0x22, 0x23, 0x26, 0x27 | tiles of the book V1 |
| 0x30, 0x31, 0x32 | the picture. The strip ends after it |

In the kinds of books bit 2 means tiles with 4 bytes, else they have 6. With bit 0 only some of the tiles are given: 4 bytes hold 32 bits, the highest first, for the next 32 tiles, then follow the tiles whose bit is 1, then the next 4 bytes, and so on. Without bit 0 all tiles follow one after the other, starting with number 0. The data can end before the 256th tile. The rest of the book stays as it was.

A tile has 4 bytes of brightness Y (top left, top right, bottom left, bottom right), and with 6 bytes two signed numbers U and V for all four pixels:

- red = Y + 2 × V
- green = Y − U / 2 (rounded down) − V
- blue = Y + 2 × U

Each is limited to 0 to 255. Tiles with 4 bytes have grey values, or numbers of colours if the film has a palette.

**Picture.** The squares of 4 × 4 pixels go from left to right and from top to bottom. A square is drawn in one of two ways:

- V1: 1 byte, a tile of the book V1. Each of its pixels fills 2 × 2 pixels
- V4: 4 bytes, tiles of the book V4 for the top left, top right, bottom left and bottom right quarter

| Kind | Meaning |
| --- | --- |
| 0x30 | a bit for each square: 0 V1, 1 V4 |
| 0x31 | a bit for each square: 0 it stays as in the last picture, 1 it is drawn. After a 1 comes the bit for V1 or V4 |
| 0x32 | all squares are V1, without bits |

The bits come in groups of 32 (4 bytes, the highest bit first). A new group is read from the data at the moment when a bit is needed and the last group is used up, also between the two bits of a square. So groups and numbers of tiles lie mixed in the data.

## Open questions and notes

- ScummVM ignores first row, first and last column, and always puts a strip below the one before. It also reads the size of a strip with 2 bytes.
- ScummVM tests for the bytes of Sega in every frame, and only looks at the first two (`FE 00`).
- FFmpeg reads at most 32 strips.

## Sources

- Date: <https://en.wikipedia.org/wiki/Cinepak>
- [`cinepak.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/cinepak.c)
- [`cinepak.cpp`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/image/codecs/cinepak.cpp)
