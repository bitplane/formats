---
id: quake-2-cin
name: "Quake II cinematic (CIN)"
also_known_as: ["id CIN", "id Software cinematic"]
kinds: ["video"]
extensions: ["cin"]
mime_types: []
platforms: ["Windows", "Linux"]
developers: ["id Software"]
first_released: "<=1997"
date_basis: "sourced limit: the year of the game"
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

# Quake II cinematic (CIN)

The films of Quake II, with 256 colours and 14 pictures in a second. Each pixel is packed with a code that depends on the pixel before it. The tables for this fill the first 64 KB of the file.

## How to recognise it

There is no signature. FFmpeg checks that width and height are from 1 to 1024, the samples in a second 0 or from 8000 to 48,000, and the next two numbers at most 2. It also looks whether the first picture unpacks to width × height bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts the films |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- id Software, [`cl_cin.c`](https://github.com/id-Software/Quake-2/blob/372afde46e7defc9dd2d719a1732b8ace1fa096e/client/cl_cin.c): the reader in the game itself
- FFmpeg, [`idcin.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/idcin.c) and [`idcinvideo.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/idcinvideo.c): another reader

## Samples

- [dexvert samples: quake2Cinematic](https://sembiance.com/fileFormatSamples/video/quake2Cinematic/)

## Original software

- [Quake II Demo](https://archive.org/details/QuakeII_1020) (Windows, 1997)
- [Quake II](https://store.steampowered.com/app/2320/) at Steam (1997)

## Related formats

None known.

## Technical specification

From the source of Quake II, compared with FFmpeg. Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4, 4 | width, height |
| 8 | 4 | sound samples in a second, 0 if there is no sound |
| 12 | 4 | bytes of a sample, 1 or 2 |
| 16 | 4 | channels |
| 20 | 65,536 | tables for unpacking |
| 65,556 | | the frames |

Each frame has:

| Size | Meaning |
|---|---|
| 4 | command: 1 a palette follows, 2 end of the film, others nothing |
| 768 | the palette, if the command is 1: red, green and blue |
| 4 | size of the rest of the picture |
| 4 | size when unpacked, width × height |
| size − 4 | the packed picture |
| | the sound |

**Sound.** It is plain. Frame *n*, counted from 0, has (*n* + 1) × rate ÷ 14 − *n* × rate ÷ 14 samples, with both parts rounded down.

**Tables.** There are 256 tables of 256 bytes, one for each value that the last pixel can have. Each byte tells how often that value comes next. From each table a Huffman tree is built. Take the two smallest numbers that aren't 0; of equal ones, the one with the lower place. The first is branch 0, the second branch 1 of a new node, which gets the next free place (256 and up) and the sum of the two. Repeat until only one is left; it is the root.

**Pictures.** The pixels go from left to right and from the top down. For each, start at the root of the tree of the last pixel and read bits, the lowest bit of each byte first, until a place below 256 is reached. This is the pixel. The first pixel of a picture uses the tree for 0. At the start of a row nothing special happens.

## Open questions and notes

- The sizes of the sound differ. The game works them out from the number of the frame. FFmpeg takes the lower and the higher size in turn, starting with the lower. For 22,050 samples in a second both are always 1575.
- FFmpeg takes a palette in which no value is above 63 to go only from 0 to 63. The game uses the values as they are.

## Sources

- Date: <https://en.wikipedia.org/wiki/Quake_II>
- [`cl_cin.c`](https://github.com/id-Software/Quake-2/blob/372afde46e7defc9dd2d719a1732b8ace1fa096e/client/cl_cin.c)
- [`idcin.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/idcin.c)
- [`idcinvideo.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/idcinvideo.c)
