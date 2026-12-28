---
id: bethesda-vid
name: "Bethesda Softworks film (VID)"
also_known_as: ["VID", "Bethsoft VID", "Access VID", "Noctropolis VID"]
kinds: ["video", "animation"]
extensions: ["vid"]
mime_types: []
platforms: ["DOS"]
developers: ["Bethesda Softworks", "Access Software", "Flashpoint Productions"]
first_released: "<=1994"
date_basis: "sourced limit: the file `TITL.VID` in the [demo of Noctropolis](https://archive.org/details/Noctropolis_demo_big), 4 January 1994"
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

# Bethesda Softworks film (VID)

A film format of games for DOS by Bethesda Softworks and by Access Software, and of the game Noctropolis by Flashpoint Productions. It has 256 colours, rows packed as runs, and sound for the Sound Blaster.

## How to recognise it

`VID` and a 0 at the start, then the byte 2, or 1 in some films of Noctropolis.

## Versions and variants

- Version 2, and version 1 in Noctropolis, see the notes on the end of a picture
- The number at 13 is 14 in the films of Bethesda and 12, 4 or 14 in those of Noctropolis
- Films without a palette that are drawn over a scene of the game (Noctropolis)

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts it, except pictures without packing |
| [ScummVM](https://www.scummvm.org/) | plays the films of games by Access Software |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`bethsoftvid.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/bethsoftvid.c), [`bethsoftvideo.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/bethsoftvideo.c) and [`bethsoftvideo.h`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/bethsoftvideo.h): reader
- ScummVM, [`movie_decoder.cpp`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/engines/access/video/movie_decoder.cpp): reader for the films of Access Software
- PNGCrushCS, [notes on the VID of Noctropolis](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/NoctropolisVid/SPEC.md): description of the differences, version 1 and unusual files

## Samples

- [Demo of Noctropolis](https://archive.org/details/Noctropolis_demo_big): `DEMO1/DEMO/TITL.VID` of 4 January 1994 and the folder `DEMO1/VID` of August 1994 in `Noctropolis_demo.iso` (not opened)
- [Demo of Future Shock](https://archive.org/details/TheTerminatorFutureShock_1020): `GAMEDATA/LOGO.VID` of 29 November 1995 in `fsdemo.zip` (not opened)
- [Daggerfall](https://archive.org/details/daggerfall_202001): `DAGGER/ARENA2/ANIM0000.VID` to `ANIM0015.VID` and `DAG2.VID` on the disc (not opened)

## Original software

- [Noctropolis, demo](https://archive.org/details/Noctropolis_demo_big), Flashpoint Productions, 1994, for DOS
- [Noctropolis](https://archive.org/details/noctropolis_usa), October 1994
- [The Terminator: Future Shock, demo](https://archive.org/details/TheTerminatorFutureShock_1020), Bethesda Softworks, 1995, for DOS
- [The Elder Scrolls II: Daggerfall](https://archive.org/details/daggerfall_202001), 1996, for DOS

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | `VID`, 0 |
| 4 | 1 | version, 2 or 1 |
| 5 | 2 | number of frames |
| 7 | 2 | width |
| 9 | 2 | height |
| 11 | 2 | time between two frames, in 1/60 second |
| 13 | 2 | 14, 12 or 4 |
| 15 | | blocks |

A block starts with a byte for its kind:

| Kind | Data |
| --- | --- |
| 0x00 | whole picture without packing: time (2), then width × height pixels |
| 0x01 | picture with changes |
| 0x02 | palette, 256 × red, green, blue, 6 bits each |
| 0x03 | whole picture |
| 0x04 | picture with changes that starts further down |
| 0x14 | end of the film |
| 0x7C | first sound: unknown (2), rate r (1), size (2), samples. There are 1,000,000 / (256 − r) samples in a second |
| 0x7D | sound: size (2), samples |

The samples have 8 bits, no sign, and one channel.

**Picture**

| Size | Meaning |
| --- | --- |
| 2 | time to add to the one in the head |
| 2 | only in 0x04: the row to start with |
| | runs |

The runs go over the pixels row by row and can go on in the next row. A byte c:

| c | Meaning |
| --- | --- |
| 0 | end of the picture |
| 1–127 | c pixels follow |
| 128–255 | c − 128 pixels. In 0x03 the next byte is their colour, in 0x01 and 0x04 they stay as they were |

The kinds end in different ways:

- 0x03 ends when all pixels are done, usually without a 0. FFmpeg takes a 0 before that as an end too
- 0x01 and 0x04 end at a 0, which can come early. In version 2 a 0 follows even if all pixels are done, in version 1 it doesn't
- 0x04 with a start row equal to the height is an empty picture. No runs and no 0 follow. ScummVM refuses it

In version 1 the last run can be longer than the pixels that are left. Then only as many pixels as are needed are in the file.

## Open questions and notes

- FFmpeg doesn't look at the version when it reads the pictures. Version 1 only makes it less sure that it has found a film.
- FFmpeg counts in steps of 16 milliseconds, ScummVM and the notes of PNGCrushCS in 1/60 second.
- A picture's own time comes after the picture in ScummVM, whose source isn't sure about that.
- Some films start with a block 0x7D before any 0x7C. The rate then comes from the first 0x7C.

## Sources

- Date: the file `TITL.VID` in the [demo of Noctropolis](https://archive.org/details/Noctropolis_demo_big), 4 January 1994
- [`bethsoftvid.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/bethsoftvid.c)
- [`bethsoftvideo.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/bethsoftvideo.c)
- [`bethsoftvideo.h`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/bethsoftvideo.h)
- [`movie_decoder.cpp`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/engines/access/video/movie_decoder.cpp)
- [notes on the VID of Noctropolis](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/NoctropolisVid/SPEC.md)
