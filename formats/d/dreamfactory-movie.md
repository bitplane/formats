---
id: dreamfactory-movie
name: "DreamFactory movie"
also_known_as: ["CyberFlix MOV", "DreamFactory MOVE", "DFile"]
kinds: ["animation", "video"]
extensions: ["mov", "move"]
mime_types: []
platforms: ["Windows", "Classic Mac OS"]
developers: ["CyberFlix"]
first_released: "<=1995"
date_basis: "sourced limit: the year of the game Dust"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "official document"]
---

# DreamFactory movie

Films and pictures to click on in the adventure games of CyberFlix: Dust, Titanic: Adventure Out of Time, Skull Cracker and RedJack. It has nothing to do with the QuickTime format, which has the same ending. The file is a box with numbered parts. Rooms, figures and sound of these games use the same box and mostly the same packing of pictures.

## How to recognise it

The size of the file stands at offset 4. The first 4 bytes are the number 0x10000. At 0x20 there is mostly a name such as `LPPALPPA` or `MOVEDFME`. The part with number 0 tells the version, see below.

## Versions and variants

- Version 1: Dust (1995)
- Version 4: Titanic: Adventure Out of Time (1996), Skull Cracker (1996). In Skull Cracker all whole numbers have the high byte first
- Version 5: RedJack, with the ending `.move`

## What opens it

| Program | What it does |
|---|---|
| [Dream Refactory](https://github.com/dhobi/dreamrefactory) | the engine of these games written anew. It plays the films in a browser |
| [DFET](https://github.com/M3tox/DFET) | gets pictures and sound out of files up to version 4 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Dream Refactory, notes on [the box](https://github.com/dhobi/dreamrefactory/blob/b3ae07c82b4138936ef403a6955500d6b7029c61/docs/engine/formats/README.md), [movies](https://github.com/dhobi/dreamrefactory/blob/b3ae07c82b4138936ef403a6955500d6b7029c61/docs/engine/formats/mov.md), [the packing](https://github.com/dhobi/dreamrefactory/blob/b3ae07c82b4138936ef403a6955500d6b7029c61/docs/engine/formats/image-codec.md) and [version 5](https://github.com/dhobi/dreamrefactory/blob/b3ae07c82b4138936ef403a6955500d6b7029c61/docs/engine/formats/dreamfactory-5.md): description
- Dream Refactory, [`image.ts`](https://github.com/dhobi/dreamrefactory/blob/b3ae07c82b4138936ef403a6955500d6b7029c61/engine/src/df/image.ts), [`image-v5.ts`](https://github.com/dhobi/dreamrefactory/blob/b3ae07c82b4138936ef403a6955500d6b7029c61/engine/src/df/image-v5.ts) and [`mov-v1.ts`](https://github.com/dhobi/dreamrefactory/blob/b3ae07c82b4138936ef403a6955500d6b7029c61/engine/src/df/mov-v1.ts): reader
- PNGCrushCS, [notes on CFDF](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/cfdf-format.md): description after other readers

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers have the low byte first, except in the files of Skull Cracker. A reader can find this out from the size at 4.

**Box:**

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | 0x10000 |
| 4 | 4 | size of the file |
| 0x14 | 4 | number n of parts |
| 0x18 | 4 | how gaps are marked: 0 a place of 0x400 or less is a gap, 1 the part named at 0x1C is one, 2 that one and the one before it |
| 0x1C | 4 | number of the gap |
| 0x20 | 8 | name |
| 0x400 | 4 × n | place of each part in the file |

The other bytes up to 0x400 aren't used by the readers.

**Part:** its number (4), size of the data (4), data. All offsets from here on count from the start of the data. A name in the tables is a byte with its length and then the letters.

**Film.** A film is a chain of sections. Part 0 is the head of the first one. All numbers of parts in a head count **from the part of this head on**.

| Version 1 | Version 4 | Size | Meaning |
| --- | --- | --- | --- |
| 2 | 2 | 4 | version |
| 0x26 | 0x1C | 2 / 4 | shortest time for a picture, in 1/60 second |
| 0x2A | 0x24 | 2, 2 | x, y on the screen |
| 0x36 | 0x2C | 2 / 4 | head of the next section, 0 for none |
| 0x3E | 0x6C | 2048 | palette: 256 times number, red, green, blue (2 each). Only the high byte of a colour counts |
| 0x22 | 0x870 | 2, 2 | height, width |
| 0x18 | 0x878 | 2 / 4 | number of pictures |
| 0x8C2 | 0x87C | 80 / 42 each | list of the pictures |

In **version 5** each part of a known kind starts with 0, 0, 5, 0, then four letters written backwards (`DEHM` for the head of a film, `PETS` for a picture) and 16 bytes of 0. The palette is no longer in the head but in each picture. The head is like that of version 4 up to 0x6C. Height and width are at 0x70, the number of pictures at 0x78 and the list at 0x7C, 46 bytes each.

**Entry of the list:**

| Version 1 | Version 4 | Version 5 | Meaning |
| --- | --- | --- | --- |
| 0x1C (2) | 12 (4) | 16 (4) | part with the picture |
| – | 16 (4) | 20 (4) | part with time, sound and places to click, 0 none |
| 2 (4) | – | – | time in 1/60 second |
| 0x28 (2 each) | 4 (2 each) | – | changed area: top, left, bottom, right |
| 0x20 (4) | – | – | part with a sound, negative or positive, 0 none |
| 0x16 (2), 0x18 (2) | – | – | what comes next: 1 end, 2 go to the picture with this number (from 0), 3 end and another film |
| – | 26 (16) | – | name |

In version 4 the part with the time has, among others, what comes next (2) at 0, the time (4) at 2, marks (1) at 6, and names of a sound, a film and a picture (16 each) at 0x12, 0x22 and 0x32. In version 5 these places are 24 higher. A picture stays for its own time or the shortest time of the head, whichever is longer.

**Picture.** Up to version 4: height (2), width (2), then the packed rows. In version 5:

| Offset | Size | Meaning |
| --- | --- | --- |
| 0x18 | 4 | place of a map of depths behind the rows |
| 0x20 | 2, 2 | height, width |
| 0x24 | 2 | 1 whole picture, 0 with parts of the last one |
| 0x26 | 2 | number of depths |
| 0x28 | 1024 | palette: blue, green, red, 0 |
| 0x428 | | packed rows |

The result is one byte for each pixel. The pictures of a section must be unpacked in order into the same memory, because rows and pixels can stay from the last picture.

**Row.** A byte divided by 4 gives m:

| m | Meaning |
| --- | --- |
| 1 | plain: a byte for each pixel |
| 2, 3, 4, 5 | runs. The base is the row 4, 3, 2 or 1 above |
| 6, 7, 8, 9 | runs. The base is the row 1, 2, 3 or 4 below, still from the last picture |
| 10 | the row stays |
| 11, 12, 13, 14 | copy of the row 4, 3, 2 or 1 above |
| 15, 16, 17, 18 | copy of the row 1, 2, 3 or 4 below |

**Runs** follow until the row is full. A byte: the lower 3 bits are the kind, the upper 5 bits the number n of pixels. If n is 0, it is the next byte + 32.

| Kind | Meaning |
| --- | --- |
| 0 | small steps from the pixel on the left |
| 1 | small steps from the same place in the base |
| 2 | the pixels stay |
| 3 | copy from the same place in the base |
| 4 | the last pixel again |
| 5 | n plain bytes |
| 6 | a byte, used n times |
| 7 | copy: distance back in pixels (2). If it is shorter than n, the pattern repeats |

**Small steps.** For kind 0 the first pixel is a plain byte and counts in n. The rest is a row of bits, highest first. For each pixel, count the 0 bits before the first 1:

| Bits | Pixel |
| --- | --- |
| 1 | same as the one it is compared with |
| z times 0 (1 to 7), 1, s | plus z if s is 1, minus z if s is 0 |
| 8 times 0, then 8 bits | plus these 8 bits |

All in 8 bits. After the run the rest of the last byte is skipped. Up to version 4 there is one special case: if n is 1 for kind 0, no bits are needed, but one more byte is skipped all the same. In version 5 it isn't.

**Depths** follow behind the rows, if there is more data (version 4): a place for each row (2 each, counted from the start of this list), and there the number of runs (1) and the runs: length (1), depth (1). They tell which parts of the picture hide a figure. Version 5 has a list of distances (4 each) before it.

## Open questions and notes

- On the PC, colour 0 is shown black and 255 white, whatever the palette says. In version 1 pixels with these two values aren't drawn on the screen.
- The game Titanic makes all colours lighter: (c / 255) to the power of 0.65.
- PNGCrushCS also names an early form without a version, with the head at other places.

## Sources

- Date: <https://en.wikipedia.org/wiki/Dust:_A_Tale_of_the_Wired_West>
- [the box](https://github.com/dhobi/dreamrefactory/blob/b3ae07c82b4138936ef403a6955500d6b7029c61/docs/engine/formats/README.md)
- [movies](https://github.com/dhobi/dreamrefactory/blob/b3ae07c82b4138936ef403a6955500d6b7029c61/docs/engine/formats/mov.md)
- [the packing](https://github.com/dhobi/dreamrefactory/blob/b3ae07c82b4138936ef403a6955500d6b7029c61/docs/engine/formats/image-codec.md)
- [version 5](https://github.com/dhobi/dreamrefactory/blob/b3ae07c82b4138936ef403a6955500d6b7029c61/docs/engine/formats/dreamfactory-5.md)
- [`image.ts`](https://github.com/dhobi/dreamrefactory/blob/b3ae07c82b4138936ef403a6955500d6b7029c61/engine/src/df/image.ts)
- [`image-v5.ts`](https://github.com/dhobi/dreamrefactory/blob/b3ae07c82b4138936ef403a6955500d6b7029c61/engine/src/df/image-v5.ts)
- [`mov-v1.ts`](https://github.com/dhobi/dreamrefactory/blob/b3ae07c82b4138936ef403a6955500d6b7029c61/engine/src/df/mov-v1.ts)
- [notes on CFDF](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/cfdf-format.md)
