---
id: psygnosis-yop
name: "Psygnosis YOP film"
also_known_as: []
kinds: ["video"]
extensions: ["yop"]
mime_types: []
platforms: ["DOS"]
developers: ["Psygnosis"]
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

# Psygnosis YOP film

A film format of Psygnosis with 256 colours and sound. Pictures are built from squares of 2 × 2 pixels.

## How to recognise it

The file begins with `YO`. FFmpeg also checks that the bytes at 2 and 3 are below 10, those at 6 and 7 aren't 0, and width and height are even.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts the films |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`yop.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/yop.c): reader of the file
- FFmpeg, [`yop.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/yop.c): the packing of the pictures

## Samples

- FFmpeg's sample collection, [`yop`](https://samples.ffmpeg.org/game-formats/yop/)
- [dexvert samples: psygnosisYOP](https://sembiance.com/fileFormatSamples/video/psygnosisYOP/)

## Original software

- [The City of Lost Children Demo](https://archive.org/details/CityChld_zip) (1997)
- [Another demo](https://archive.org/details/Lost_Children_demo) (1997)
- [The City of Lost Children](https://archive.org/details/tco-lc) (PC, Italian, English and Spanish, 1997)

## Related formats

None known.

## Technical specification

From the source of FFmpeg. Numbers have the low byte first.

### Head

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | `YO` |
| 2 | 2 | each byte below 10 |
| 4 | 2 | not known |
| 6 | 1 | pictures in a second |
| 7 | 1 | size of a frame in units of 2048 bytes |
| 8 | 2 | width |
| 10 | 2 | height |
| 12 | 1 | number of colours in each palette |
| 13 | 1 | first colour in the 1st, 3rd, 5th … picture |
| 14 | 1 | first colour in the 2nd, 4th, 6th … picture |
| 15 | 3 | not known |
| 18 | 2 | size of the sound in each frame, at least 920 |

A pixel is twice as high as wide. The frames start at offset 2048 and all have the same size:

| Size | Meaning |
|---|---|
| 4 | not known |
| number of colours × 3 | palette: red, green and blue, each from 0 to 63 |
| size of the sound | sound |
| the rest | the picture |

The palette replaces only the colours from the first one on. The rest stay as they were.

Of the sound only the first 920 bytes are used. They hold 1840 samples of 4 bits, packed with IMA ADPCM, one channel, 22,050 samples in a second. FFmpeg uses its reader for the APC kind of IMA ADPCM; that kind has no head in the data.

### Pictures

Squares of 2 × 2 pixels go from left to right and from the top down. Each has a code of 4 bits. Codes and colours stand in one row of bytes: when a code is needed, a byte is taken, its upper half is this code and its lower half is kept for the next one. The colours of a square are taken from the bytes after that.

**Codes 0 to 14.** The first colour is for the top left pixel. The table tells which of the colours read goes to the other pixels, counted from 0, and how many colours are read:

| Code | Top right | Bottom left | Bottom right | Colours |
|---|---|---|---|---|
| 0 | 1 | 2 | 3 | 4 |
| 1 | 1 | 2 | 0 | 3 |
| 2 | 1 | 2 | 1 | 3 |
| 3 | 1 | 2 | 2 | 3 |
| 4 | 1 | 0 | 2 | 3 |
| 5 | 1 | 0 | 0 | 2 |
| 6 | 1 | 0 | 1 | 2 |
| 7 | 1 | 1 | 2 | 3 |
| 8 | 0 | 1 | 2 | 3 |
| 9 | 0 | 1 | 0 | 2 |
| 10 | 1 | 1 | 0 | 2 |
| 11 | 0 | 1 | 1 | 2 |
| 12 | 0 | 0 | 1 | 2 |
| 13 | 0 | 0 | 0 | 1 |
| 14 | 1 | 1 | 1 | 2 |

**Code 15.** A second code follows. The square is copied from another place in the same picture:

| Second code | Right | Down | | Second code | Right | Down |
|---|---|---|---|---|---|---|
| 0 | −4 | −4 | | 8 | 1 | −3 |
| 1 | −2 | −4 | | 9 | 3 | −3 |
| 2 | 0 | −4 | | 10 | −3 | −1 |
| 3 | 2 | −4 | | 11 | −2 | −2 |
| 4 | −4 | −2 | | 12 | 0 | −2 |
| 5 | −4 | 0 | | 13 | 2 | −2 |
| 6 | −3 | −3 | | 14 | 4 | −2 |
| 7 | −1 | −3 | | 15 | −2 | 0 |

## Open questions and notes

This rests on one reader. No search for a second one was made.

## Sources

- Date: <https://en.wikipedia.org/wiki/The_City_of_Lost_Children_(video_game)>
- FFmpeg, [`yop.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/yop.c): the name of the maker
- [`yop.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/yop.c)
