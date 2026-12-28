---
id: id-roq
name: "RoQ video (id Software, Trilobyte)"
also_known_as: ["RoQ", "id RoQ"]
kinds: ["animation", "video"]
extensions: ["roq"]
mime_types: []
platforms: ["DOS", "Windows", "Classic Mac OS", "Linux"]
developers: ["Trilobyte", "id Software"]
first_released: "<=1995"
date_basis: "sourced limit: the year of The 11th Hour"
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

# RoQ video (id Software, Trilobyte)

The film format of The 11th Hour and later of Quake III Arena and other games with its engine. Each frame brings two lists: one with small tiles of 2 × 2 pixels and one with groups of four of them. The picture is built from these and from pieces of an earlier picture.

## How to recognise it

The file starts with the bytes 84 10, a size that is 0 or FF FF FF FF, and the number of frames in a second (2 bytes).

## Versions and variants

| Start | Meaning |
|---|---|
| 84 10 00 00 00 00 | the early form of Trilobyte: moves count double, and the rate is 0, which means 30 |
| 84 10 FF FF FF FF | the later form |

Trilobyte also used pictures packed with JPEG and films with a mask for clear pixels.

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | shows and converts the later form, without JPEG pictures and masks |
| [ScummVM](https://www.scummvm.org/) | plays the films of the Groovie engine |
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ScummVM, `roq.cpp`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/engines/groovie/video/roq.cpp): a reader with JPEG and masks
- [FFmpeg, `roqvideodec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/roqvideodec.c): a reader for the pictures
- [FFmpeg, `idroqdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/idroqdec.c): the parts of the file
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/roq.rs`: a third reader

## Samples

None recorded yet.

## Original software

- [demo #1 of The 11th Hour](https://archive.org/details/Eleventh_Hour_demo), 1995
- [demo #2 of The 11th Hour](https://archive.org/details/11th_Hour_demo), 1995; the films are in `MEDIA/*.GJD`
- [Quake III Arena, demo](https://archive.org/details/QuakeIiiArenaDemo), Windows, 1999 (`Q3ADemo.exe`)

None of them was opened for this page.

## Related formats

[VDX video (The 7th Guest)](../t/trilobyte-vdx.md): the film format of the game before it.

## Technical specification

Numbers have the low byte first. The file is a row of parts: kind (2 bytes), size of the data (4), a number p (2), data. In the first part, kind 0x1084, p is the number of frames in a second.

| Kind | Data |
|---|---|
| 0x1001 | width, height (2 bytes each), 8 and 4 (2 bytes each). If p is 1, the tiles have a mask |
| 0x1002 | tiles |
| 0x1011 | frame |
| 0x1012 | frame as a JPEG file |
| 0x1013 | the last frame is shown again, no data |
| 0x1020 | sound, one channel |
| 0x1021 | sound, two channels |
| 0x1030 | only a head in front of other parts. Its size isn't to be skipped |

**Tiles (0x1002).** The high byte of p is the number n2 of small tiles, 0 = 256. The low byte is the number n4 of groups. If it is 0, there are 256 of them when data are left after the small tiles, otherwise none.

- Small tile, 6 bytes: brightness top left, top right, bottom left, bottom right, then the colour differences blue and red for all four. With a mask a byte for the mask follows each brightness, 10 bytes in all. Brightness and colour are those of JPEG.
- Group, 4 bytes: the numbers of four small tiles, top left, top right, bottom left, bottom right.

If fewer tiles come, the others stay as they were.

**Frame (0x1011).** The high byte of p is the mean move mx, the low byte my, both with a sign. The picture is divided into squares of 16 × 16 pixels from left to right and from top to bottom, and each of these into four squares of 8 × 8, top left, top right, bottom left, bottom right. For each there is a code of 2 bits. Eight codes stand in a number of 2 bytes, the highest first. A new number is read from the stream when it is needed, between the other data.

| Code | Square of 8 × 8 | Square of 4 × 4 |
|---|---|---|
| 0 | no change, see below | no change |
| 1 | copy: a byte m | copy: a byte m |
| 2 | number of a group (1 byte). It is drawn twice as wide and high | number of a group |
| 3 | four squares of 4 × 4 follow, each with a code of its own | numbers of four small tiles (4 bytes) |

*Copy:* the source lies in the last picture, 8 − (m >> 4) − mx pixels to the right and 8 − (m & 15) − my down. In the early form both numbers are doubled.

*No change:* the readers use two pictures in turn, and a square with code 0 isn't touched. So it shows the pixels of the picture **two** frames before. After the first frame both pictures are the same.

**Sound,** 22,050 samples in a second with 16 bits. p is the start value. With two channels its high byte × 256 is that of the left one and its low byte × 256 that of the right one. Each byte b gives a sample: the square of its low 7 bits is added to the last one, or subtracted if the highest bit is 1. With two channels left and right take turns.

## Open questions and notes

- The start value of the sound: FFmpeg takes p as it is. ScummVM turns round its highest bit (with two channels those of both bytes). The NihAV tool looks at the first sound part: if the high byte of p, or each of both, lies between 0x60 and 0xA0, it does the same as ScummVM, otherwise as FFmpeg. So there seem to be two kinds of files.
- Some films of Trilobyte leave out every second row. For films that are at least three times as wide as high ScummVM takes the doubled moves, and the NihAV tool then doubles only the way to the side if the size is 640 × 160.
- There is also a kind 0x1000, which none of the readers knows.

## Sources

- Date: <https://en.wikipedia.org/wiki/The_11th_Hour_(video_game)>
- [ScummVM, `roq.cpp`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/engines/groovie/video/roq.cpp)
- [FFmpeg, `roqvideodec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/roqvideodec.c)
- [FFmpeg, `idroqdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/idroqdec.c)
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
