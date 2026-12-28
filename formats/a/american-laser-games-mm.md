---
id: american-laser-games-mm
name: "American Laser Games film (MM)"
also_known_as: ["MM video", "IBM PhotoMotion MM"]
kinds: ["video"]
extensions: ["mm"]
mime_types: []
platforms: ["DOS"]
developers: ["American Laser Games"]
first_released: "<=1994"
date_basis: "sourced limit: the year of a game"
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

# American Laser Games film (MM)

The films in the PC versions of the shooting games by American Laser Games, such as Mad Dog McCree and Crime Patrol. They have 256 colours and simple sound.

## How to recognise it

There is no signature. The file begins with a chunk of kind 0 whose size is 22, 24 or 26. So the first six bytes are `00 00 16 00 00 00`, or the same with `18` or `1A`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts the films |
| [ScummVM](https://www.scummvm.org/) | plays them in the games |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`mm.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/mm.c) and [`mmvideo.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/mmvideo.c): reader of the file and of the pictures
- ScummVM, [`video.cpp`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/engines/alg/video.cpp): another reader

## Samples

None recorded yet.

## Original software

- [Crime Patrol, demo](https://archive.org/details/CPDEMO_zip), August 1994, for DOS
- [Mad Dog McCree](https://archive.org/details/PCMadDog_), for DOS
- [Crime Patrol](https://archive.org/details/msdos_Crime_Patrol_1994), 1994, for DOS
- [Drug Wars](https://archive.org/details/drug-wars-1995-american-laser-games), 1995
- [The Last Bounty Hunter](https://archive.org/details/TheLastBountyHunterPCCD-ROMALG0002891995), 1995

None of them was opened for this page.

## Related formats

None known.

## Technical specification

From the sources of FFmpeg and ScummVM. Numbers have the low byte first.

The film is a row of chunks. Each has a kind (2), a size (4) and that many bytes of data. In the games several films stand in one file. There each film begins with 4 more bytes, its size.

| Kind | Meaning |
|---|---|
| 0x00 | head, always first |
| 0x02 | picture: plain pixels |
| 0x05 | picture: changes |
| 0x08 | picture: whole |
| 0x0C | as 0x08, pixels twice as wide |
| 0x0D | as 0x05, pixels twice as wide |
| 0x0E | as 0x08, pixels twice as wide and twice as high |
| 0x0F | as 0x05, pixels twice as wide and twice as high |
| 0x14 | another kind of sound, not read |
| 0x15 | sound: one channel, 8 bits, unsigned, 8000 samples in a second |
| 0x16 | sound with 11,000 samples in a second (only in ScummVM) |
| 0x30 | all 256 colours (only in ScummVM) |
| 0x31 | some colours |

### Head

The offsets are counted from the start of the data of the chunk.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of chunks |
| 2 | 2 | pictures in a second |
| 4 | 2 | number of the screen mode of the PC, 0x13 |
| 6 | 2 | width |
| 8 | 2 | height |
| 10 | 12 | six numbers: 2, 5, 0x0C, 0x0D, 0x0E, 0x0F, the kinds of the pictures |
| 22 | 2 | kind of the sound, 21 (0x15). Only if the size is 24 or more |

### Colours

Kind 0x31 has the number of the first colour (2), the number of colours (2) and then red, green and blue for each, from 0 to 63. Kind 0x30 has only the 256 colours.

### Whole pictures (0x08, 0x0C, 0x0E)

Each byte is a code:

- 128–255: one pixel of this colour
- 0–127: the next byte is a colour. It is written code + 2 times

Pixels with colour 0 are left as they were. A run ends at the latest at the end of the row. When the row is full, the next one begins.

With kind 0x0C each pixel is written twice side by side. With 0x0E each row is written into two rows as well.

### Changes (0x05, 0x0D, 0x0F)

The data begins with a number of 2 bytes, the size of the list of steps. Then comes the list, and after it the new pixels.

Each step has two bytes, *a* and *b*:

- *a* & 127 = 0: go down by *b* rows. (If the top bit of *a* is set, it is *b* + 256.)
- otherwise: (*a* & 127) bytes follow. The first pixel is at column *b*, or *b* + 256 if the top bit of *a* is set. The highest bit of each byte is its first pixel. For each bit with the value 1 the next new pixel is written, for 0 the pixel stays. Then the next row begins

With kind 0x0D each bit stands for two pixels side by side. With 0x0F it stands for 2 × 2 pixels, and the next step begins two rows further down. The number of rows to go down is not doubled.

## Open questions and notes

FFmpeg reads only 2 bytes for the size of the chunks after the head, ScummVM 4.

## Sources

- Date: <https://en.wikipedia.org/wiki/Crime_Patrol_(video_game)>
- [`mm.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/mm.c)
- [`mmvideo.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/mmvideo.c)
- [`video.cpp`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/engines/alg/video.cpp)
