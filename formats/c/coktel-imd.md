---
id: coktel-imd
name: "Coktel Vision film (IMD)"
also_known_as: ["IMD", "Coktel Vision IMD", "PreIMD"]
kinds: ["video", "animation"]
extensions: ["imd"]
mime_types: []
platforms: ["DOS"]
developers: ["Coktel Vision"]
first_released: "<=1991"
date_basis: "sourced limit: the year of Fascination, the oldest of the games that MultimediaWiki names"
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

# Coktel Vision film (IMD)

The older film format of the games by Coktel Vision, followed later by [Video and Music Data (Sierra, Coktel Vision)](../s/sierra-vmd.md). The film is a chain of commands for sound, colours and pictures, and it can jump to another place.

## How to recognise it

There is no signature. The first two bytes are 0 and the third, the version, is at least 2.

## Versions and variants

- Version 2: the plain form
- Version 3: with a rectangle for the pictures
- Version 4: with a list of the places of all pictures
- An older form that ScummVM calls "PreIMD" has no head at all, see the end

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays the films in the games |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM, [`coktel_decoder.cpp`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/video/coktel_decoder.cpp): source of a reader
- [MultimediaWiki: IMD](https://wiki.multimedia.cx/index.php/IMD), with the layout and a list of games
- ScummVM, [`videoplayer.cpp`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/engines/gob/videoplayer.cpp), which gives the ending `.IMD`

## Samples

None recorded yet.

## Original software

- [Fascination](https://archive.org/details/fascination_202106), 1994, the CD, for DOS
- [Fascination, set up for newer Windows](https://archive.org/details/fascination-mr-abandonware), the CD edition of the game of 1991, in an installer
- [Lost in Time](https://archive.org/details/lost-in-time), 1993, the CD, for DOS
- [Inca](https://archive.org/details/inca-1993), 1993, the CD, for DOS
- [Goblins Quest 3, demo](https://downloads.scummvm.org/frs/demos/gob/gob3-dos-demo-en.zip), for DOS, from the [demos of ScummVM](https://www.scummvm.org/demos/)
- [Lost in Time, demo](https://downloads.scummvm.org/frs/demos/gob/lostintime-dos-ni-demo-en.zip), for DOS, from the same place

None of them was opened for this page. The films stand inside larger files, such as `INTRO.STK`.

## Related formats

None known.

## Technical specification

From the source of ScummVM. Numbers have the low byte first.

### Head

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | 0 |
| 2 | 1 | version |
| 3 | 1 | what the file has: 0x20 sizes, 0x40 sound, 0x80 rectangles for each picture |
| 4 | 2 | number of pictures |
| 6 | 2, 2 | place on the screen: x, y |
| 10 | 2, 2 | width, height |
| 14 | 2 | flags |
| 16 | 2 | place of the first picture |
| 18 | 768 | 256 colours: red, green and blue, each from 0 to 63 |

After that, these parts follow in this order, as far as they are there:

| When | Size | Meaning |
|---|---|---|
| version 3 and up | 2 | 0 or 1: is there a rectangle for the pictures? |
| if so | 2, 2, 2, 2 | its x, y, width, height |
| version 4 and up | 4 | place of the list of pictures, or 0 |
| 0x80 | 4 | place of the list of rectangles |
| 0x40 | 2, 2, 2 | samples in a second, length of a piece of sound, number of pieces at the start |
| 0x20 | 2, 2 | two sizes of the space needed. If the first is 0, both follow as numbers of 4 bytes |

The sign of the first number for the sound doesn't count. A number of pieces *n* below 0 means −*n* − 1. The pictures in a second are the samples in a second divided by the length of a piece.

The list of pictures has 4 bytes for each, its place in the file. The list of rectangles has 8 bytes for each: left, top, right, bottom. Right and bottom still belong to it.

### Commands

From the first picture on, each picture begins with a number of 2 bytes:

| Number | Meaning |
|---|---|
| 0xFFF0 | skip 2 bytes and read another number |
| 0xFFF1 | nothing more, this picture ends here |
| 0xFFF2 | a size (2) and that many bytes to skip, then the picture ends |
| 0xFFF3 | the same with a size of 4 bytes |
| 0xFF00 | one piece of sound: 8 bits, unsigned |
| 0xFF01 | the pieces for the start, one after the other |
| 0xFFF4 | skip 2 bytes, then 256 new colours (768 bytes) |
| 0xFFFD | go on with the picture whose number follows (2) |
| 0xFFFC | a size (4), then a picture of size + 2 bytes |
| 0 | the picture stays as it is |
| other | a picture of number + 2 bytes |

The order is fixed: first at most one of the sound commands, then the colours, then jump or picture. After each of them the next number is read. Without a sound command the piece is silent. The jump works only if the file has a list of pictures. Without one the picture ends there.

### Pictures

Which part of the field a picture covers: the first one covers the whole field. Later ones cover their entry in the list of rectangles, if there is one and its left isn't −1; otherwise the rectangle for all pictures; otherwise the whole field.

The first byte is the method. With bit 0x10, the number of the first colour (1) and 16 colours (48 bytes, 0 to 63) follow. The rest is as in [Video and Music Data (Sierra, Coktel Vision)](../s/sierra-vmd.md): bit 0x80 means LZ, then 1 is rows with gaps, 2 plain pixels, 0x42 plain with four pixels for each byte, and other methods write each row twice. The method with runs (3) isn't used here.

### The older form

The size of the pictures isn't in the file; the game has to know it. The file begins with the number of pictures (2). Each picture has a size (2), that many bytes, and 2 more bytes:

- the first byte is the method. If it is 0, 256 colours (768 bytes) follow, and then the real method. ScummVM skips these colours
- method 2: plain pixels
- other methods: codes as for rows with gaps, but the field is one long line

## Open questions and notes

- ScummVM warns that methods with double rows are untested ("renderBlockSparse2Y").
- With bit 0x10, ScummVM sets at most 255 − first colour of the 16 colours.

The page in MultimediaWiki is a second description.

## Sources

- Date: [MultimediaWiki: IMD](https://wiki.multimedia.cx/index.php/IMD) (the games); [Fascination](https://archive.org/details/fascination-mr-abandonware) (its year)
- ScummVM, [`coktel_decoder.h`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/video/coktel_decoder.h): the maker
- [`coktel_decoder.cpp`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/video/coktel_decoder.cpp)
