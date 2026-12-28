---
id: apple-video-rpza
name: "Apple Video (RPZA)"
also_known_as: ["RPZA", "Apple Video", "Road Pizza"]
kinds: ["video"]
extensions: ["pdv"]
mime_types: []
platforms: ["Classic Mac OS", "macOS", "Windows"]
developers: ["Apple"]
first_released: "<=1995"
date_basis: "sourced limit: the file `QTRPZA.QTC` of [QuickTime 2 for Windows](https://archive.org/details/qt-2_20240901), 27 March 1995"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# Apple Video (RPZA)

One of the first packings for films in QuickTime. The picture is cut into squares of 4 × 4 pixels, and each square is left as it was, filled with one colour, mixed from two colours, or stored in full. Colours have 15 bits.

## How to recognise it

The frames lie in a QuickTime film, where the packing has the name `rpza`. Each frame starts with the byte `E1`.

## Versions and variants

- None known

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts it |
| [ScummVM](https://www.scummvm.org/) | plays it in games |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`rpza.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/rpza.c): reader
- ScummVM, [`rpza.cpp`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/image/codecs/rpza.cpp): another reader

## Samples

None recorded yet.

## Original software

- [QuickTime 2.02 for Windows](https://archive.org/details/qt-2_20240901), Apple, files of March 1995. `BIN/QTRPZA.QTC` in `QT2.zip` is the part for this packing, by its name
- [QuickTime 1.0 for Developers](https://archive.org/details/QuickTime10forDevelopers), Apple, 1991, for Classic Mac OS
- [QuickTime 1.5 for Developers](https://archive.org/details/QuickTime15forDevelopers), Apple, 1992, for Classic Mac OS
- [QuickTime, beta release](https://archive.org/details/QuickTimeTheBetaRelease), Apple, 1991, for Classic Mac OS

None of them was opened for this page.

## Related formats

- [QuickTime Animation](../q/quicktime-animation.md), another early code of QuickTime
- [Microsoft Video 1](../m/microsoft-video-1.md), a similar plan with blocks of 4 × 4 pixels

## Technical specification

Numbers have the high byte first. A colour has 2 bytes: from the highest bit one bit without use, 5 bits red, 5 bits green, 5 bits blue.

**Frame**

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 1 | 0xE1 |
| 1 | 3 | size of the frame, these 4 bytes included |
| 4 | | codes |

If the size doesn't fit to the one in the QuickTime file, both readers trust the QuickTime file.

The squares go from left to right and from top to bottom. Width and height are rounded up to a multiple of 4. The codes follow each other until the data ends. In a code byte the low 5 bits plus 1 are the number of squares n.

| Code byte | Followed by | Meaning |
| --- | --- | --- |
| 0x80–0x9F | nothing | n squares stay as in the last picture |
| 0xA0–0xBF | a colour | n squares in this colour |
| 0xC0–0xDF | colour A, colour B, n × 4 bytes | n squares mixed from the two colours |
| 0xE0–0xFF | | not known. FFmpeg stops here |
| 0x00–0x7F | see below | one square |

**Mixed squares.** Each square has 4 bytes, one for each row from top to bottom. A byte has 2 bits for each pixel, the leftmost pixel in the highest bits.

| Bits | Colour |
| --- | --- |
| 0 | B |
| 1 | (A + 3 × B) / 4 |
| 2 | (3 × A + B) / 4 |
| 3 | A |

The mix is made for red, green and blue alone, rounded down.

**Code byte with the top bit 0.** This byte and the next one are colour A. The top bit of the byte after them tells what follows:

- 1: colour B (2 bytes) and 4 bytes for one mixed square
- 0: 15 more colours. With colour A as the first they are the 16 pixels of one square, row by row

## Open questions and notes

- ScummVM mixes with other parts: (11 × A + 21 × B) / 32 and (21 × A + 11 × B) / 32.

## Sources

- Date: the file `QTRPZA.QTC` of [QuickTime 2 for Windows](https://archive.org/details/qt-2_20240901)
- [`rpza.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/rpza.c)
- [`rpza.cpp`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/image/codecs/rpza.cpp)
