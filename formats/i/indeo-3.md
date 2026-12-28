---
id: indeo-3
name: "Intel Indeo 3"
also_known_as: ["IV31", "IV32"]
kinds: ["video"]
extensions: []
mime_types: []
platforms: ["Windows", "Classic Mac OS"]
developers: ["Intel"]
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

# Intel Indeo 3

A video code of Intel, made for films on CD-ROM. It cuts each plane into cells and stores steps from the line above or from the last frame.

## How to recognise it

In AVI files the code is `IV31` or `IV32`. A frame has a check at offset 8: the 32-bit number there is the XOR of the numbers at 0, 4 and 12 with 46 52 4D 48 (hex, highest byte first, the letters `FRMH`).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/indeo3.c) (C) | reads it, without 8-bit pixels and half-pixel vectors |
| [NihAV](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-indeo/src/codecs/indeo3.rs) (Rust) | reads it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [indeo3.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/indeo3.c) and [indeo3data.h](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/indeo3data.h) of FFmpeg
- [indeo3.rs](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-indeo/src/codecs/indeo3.rs) of NihAV

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Intel Indeo 2](../i/indeo-2.md), the forerunner
- [Intel Indeo Video Interactive 4](../i/indeo-4.md) and [Intel Indeo Video Interactive 5](../i/indeo-5.md), the followers, built in another way
- [Cinepak](../c/cinepak.md), a rival of the time

## Technical specification

All numbers have the low byte first.

### Frame head

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | number of the frame |
| 4 | 4 | a second number |
| 8 | 4 | check, see above |
| 12 | 4 | size of the data |

The second head follows. All offsets in it count from its start.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | version, 32 |
| 2 | 2 | flags |
| 4 | 4 | size of the data in bits. 128 = nothing but this head; the last frame stays |
| 8 | 1 | number added to the table numbers |
| 9 | 1 | reserved |
| 10 | 2 | checksum |
| 12 | 2 | height |
| 14 | 2 | width |
| 16 | 4 | offset of the Y plane |
| 20 | 4 | offset of the V plane |
| 24 | 4 | offset of the U plane |
| 28 | 4 | not used |
| 32 | 16 | pairs of table numbers, 4 bits each |

| Flag | Meaning |
|---|---|
| 2 | pixels have 8 bits, else 7 |
| 4 | key frame |
| 10 | vectors count half pixels in y |
| 20 | vectors count half pixels in x |
| 100 | no later frame needs this one |
| 200 | which of the two frame buffers is used |

The flags are in hex. The width is 16 to 640, the height 16 to 480, both multiples of 4. The colour planes have a quarter of the width and of the height. Pixels of 7 bits are doubled for the display.

### Plane

A plane begins with the number of vectors (32 bits, at most 256) and the vectors, 2 signed bytes each, y first. Then come 2-bit codes, highest bit first, that split the plane in two trees:

| Code | First tree | Second tree |
|---|---|---|
| 0 | split in an upper and a lower part | the same |
| 1 | split in a left and a right part | the same |
| 2 | the cell is coded by itself; the second tree begins | nothing stored; 2 bits tell if the cell is copied (0) or left alone (1) |
| 3 | the cell takes the last frame with a vector, whose number follows in 1 byte; the second tree begins | the data of the cell follow |

The numbers of vectors and the data of cells are whole bytes. They stand at the next whole byte after the 2-bit code. The codes left in the byte already begun are used first; after them the codes go on behind the data.

Cells are measured in blocks of 4 × 4 pixels. The plane is first cut in strips of 160 pixels (colour: 40).

### Data of a cell

The first byte has the mode in the upper and the table number in the lower 4 bits.

| Mode | Blocks |
|---|---|
| 0, 1 | 4 × 4 |
| 3, 4 | 4 × 8, every second line is made from its neighbours; only in cells coded by themselves |
| 10 | 8 × 8 |
| 11 | 4 × 8; only in cells with a vector |

Modes 1 and 4 use two tables in turn from line to line. A byte below F8 picks steps for two or four pixels from the table. They are added to the line above or to the old picture. The bytes F8 to FF stand for lines and blocks without steps. The line above the picture counts as 64.

## Open questions and notes

- FFmpeg says that it has met no frame with 8-bit pixels or half-pixel vectors, and refuses them.

## Sources

- Date: no source
- [Indeo](https://en.wikipedia.org/wiki/Indeo), Wikipedia: purpose, Cinepak as a rival
- [indeo3.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/indeo3.c)
- [indeo3data.h](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/indeo3data.h)
- [indeo3.rs](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-indeo/src/codecs/indeo3.rs)
