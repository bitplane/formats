---
id: bolt-engine-graphics
name: "BOLT library and RTF animation"
also_known_as: ["BOLT", "BLT", "RL7"]
kinds: ["document, catalogue or container", "raster", "animation", "game graphics, sprite or bitmap font"]
extensions: ["blt", "rtf"]
mime_types: []
platforms: ["Windows", "Philips CD-i"]
developers: ["Funhouse Design"]
first_released: "<=1993"
date_basis: "sourced limit: the year of Cartoon Carnival on the CD-i"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "specification"]
---

# BOLT library and RTF animation

The files of the BOLT engine, used for Merlin's Apprentice, Labyrinth of Crete and Cartoon Carnival on Windows and on the Philips CD-i. A `.blt` file is a library with pictures, palettes and other data. An `.rtf` file holds animations with sound and has nothing to do with the text format of the same name.

## How to recognise it

- A library starts with `BOLT`.
- An animation file for Windows starts with `MAP` and a space.
- On the CD-i, animation files start with `RTFH`.

## Versions and variants

On the CD-i the files are made for reading sector by sector, with 2324 bytes of data in each sector. If they are copied like ordinary files with 2048 bytes for a sector, parts are missing. The library has the same layout on both machines, but the animation files don't.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays the games |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM: [`resource.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/bolt/resource.cpp) (library, packing), [`resource_cdi.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/bolt/resource_cdi.cpp) (CD-i), [`utils.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/bolt/utils.cpp) (pictures, palettes), [`xplib/blit.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/bolt/xplib/blit.cpp) (runs), [`rtf.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/bolt/rtf.cpp) and [`av.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/bolt/av.cpp) (animations)
- [Notes on the CD-i disc of Merlin's Apprentice: BOLT](https://github.com/vs-sr-dev/cdi-merlinsapprentice-doc/blob/b7146c9a511151ffe80cf89df6073542b0e4bc4a/docs/05-bolt-library.md), written with the help of an AI

## Samples

- [Cartoon Carnival](https://archive.org/details/win3_hbcc), file `win3_hbcc.zip`, folder `ASSETS`: seven `.BLT` libraries, such as `BOOTHS.BLT` and `SCOOBY.BLT`
- [Merlin's Apprentice](https://archive.org/details/merlins-apprentice), file `BOLTLIB.BLT`, and [Labyrinth of Crete](https://archive.org/details/labyrinth-of-crete), file `DISC/BOLTLIB.BLT`

## Original software

- [Merlin's Apprentice](https://archive.org/details/merlins-apprentice), 1995, Windows 3.1 and Macintosh, and [for the CD-i](https://archive.org/details/merlins-apprentice-philips-cd-i-europe), 1995, European disc
- [Labyrinth of Crete](https://archive.org/details/labyrinth-of-crete), 1996, Windows and Macintosh
- [Cartoon Carnival](https://archive.org/details/win3_hbcc), 1995, Windows, and [for the CD-i](https://archive.org/details/CARTOONCARNIVAL), 1993

## Related formats

None known.

## Technical specification

Numbers have the high byte first.

**Library**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `BOLT` |
| 4 | 7 | not known |
| 11 | 1 | number of groups; 0 means 256 |
| 12 | 4 | size of the library |
| 16 | 16 each | the groups |

A group has flags, two numbers for the program (1 byte each), the number of parts (1 byte, 0 means 256), the size of its data (4), its place (4), and 4 bytes not used. At its place there are 16 bytes for each part, and then the data.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | flags; with 0x08 the part isn't packed |
| 1 | 2 | two numbers for the program |
| 3 | 1 | kind of the part: 8 = picture, 10 = palette |
| 4 | 4 | size when unpacked |
| 8 | 4 | place in the file |
| 12 | 4 | not used |

Some kinds change from game to game, but these two are the same in all.

**Packing:** each step starts with a byte.

| Byte | Meaning |
|---|---|
| 0x00-0x3F | 31 - (byte and 0x1F) bytes follow |
| 0x40-0x7F | copy 35 - (byte and 0x1F) bytes. The distance is in the next byte; add 256 if 0x20 is set |
| 0x80-0xBF | copy (32 - (byte and 0x1F)) × 4 bytes, and 2 more if 0x20 is set. The distance is 2 × the next byte |
| 0xC0-0xDF | three more bytes n, a, b: fill (32 - (byte and 0x1F) + 32 × n) × 4 bytes |
| 0xE0-0xFF | end, if everything is unpacked |

A distance counts bytes back from the place where the next byte goes. The copied part can overlap itself.

**Picture**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | 1 = packed with runs |
| 1 | 1 | 0x02 = colour 0 is clear; 0x10 = the pixels are somewhere else |
| 2 | 4 | not known |
| 6 | 2 | x |
| 8 | 2 | y |
| 10 | 2 | width |
| 12 | 2 | height |
| 14 | 4 | not known |
| 18 | 4 | where the pixels are, if they are somewhere else |
| 22 | 2 | not known |
| 24 | | the pixels, one byte each |

In runs, a byte below 0x80 is one pixel. From 0x80 on, the byte less 0x80 is the colour and the next byte the number of pixels. The number 0 fills the row to its end and begins the next one. Every row ends in this way, even if it is full already.

**Palette:** a number not known, the first and the last colour (2 bytes each), then 3 bytes for red, green and blue for each colour, counted from colour 0. A palette with 128 colours has 390 bytes. One picture uses 128 colours, so that two can lie on top of each other.

**Animation file on Windows:** `MAP ` and a size (4 bytes), then 4 bytes for each animation with its place. An animation is a row of pieces: a name of 4 letters, a size (4 bytes), the data, and a zero byte if the size is odd.

| Piece | Content |
|---|---|
| `RL7 `, `rl7 ` | a picture with runs as above, for the whole screen |
| `RL7F`, `rl7f` | the same for the front, with colour 0 clear |
| `RL7B` | the same for the back |
| `PLTE`, `PLTF`, `PLTB` | first colour and number of colours (2 bytes each), then 3 bytes for each. `PLTB` belongs to the back |
| `A228` | sound: 8 bits, 22050 values in a second |
| `TRGR` | a signal to the program |
| `EOR ` | end |

Width and height aren't in the file. The program knows them. Pictures with small letters are never left out when the machine is too slow.

## Open questions and notes

- The notes on the CD-i disc come from the file itself, not from ScummVM. They found the same table of parts, the flag 0x08, and the pictures and palettes with the numbers 8 and 10. They read the header as 32 bytes, with a group table after it. ScummVM's reading explains the same bytes better: the first group starts at 16. The packing was not solved there.
- For byte 0x3F in the packing, the Windows part of ScummVM takes 0 bytes and the CD-i part takes 1.
- For 0xC0-0xDF, the Windows part of ScummVM fills with b only. The CD-i part fills with a and b in turn.
- The sample size of `A228` is taken from how ScummVM works out the time.

## Sources

- Date: [Cartoon Carnival on the CD-i](https://archive.org/details/CARTOONCARNIVAL), 1993
- [Cartoon Carnival for Windows](https://archive.org/details/win3_hbcc): made by Funhouse Design
- [`carnival/resource.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/bolt/carnival/resource.cpp) for the kinds, [`detection_tables.h`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/bolt/detection_tables.h) for the games, [`carnival/cdi_stream.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/bolt/carnival/cdi_stream.cpp) for `RTFH`
- [CD-i notes: real-time files](https://github.com/vs-sr-dev/cdi-merlinsapprentice-doc/blob/b7146c9a511151ffe80cf89df6073542b0e4bc4a/docs/06-realtime-files.md)
- [`resource.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/bolt/resource.cpp)
- [`resource_cdi.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/bolt/resource_cdi.cpp)
- [`utils.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/bolt/utils.cpp)
- [`xplib/blit.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/bolt/xplib/blit.cpp)
- [`rtf.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/bolt/rtf.cpp)
- [`av.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/bolt/av.cpp)
- [Notes on the CD-i disc of Merlin's Apprentice: BOLT](https://github.com/vs-sr-dev/cdi-merlinsapprentice-doc/blob/b7146c9a511151ffe80cf89df6073542b0e4bc4a/docs/05-bolt-library.md)
