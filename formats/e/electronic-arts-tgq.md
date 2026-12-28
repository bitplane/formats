---
id: electronic-arts-tgq
name: "Electronic Arts TGQ"
also_known_as: ["TGQ", "EA TGQ"]
kinds: ["video"]
extensions: ["tgq", "uv"]
mime_types: []
platforms: ["DOS", "PlayStation", "game consoles"]
developers: ["Electronic Arts"]
first_released: "<=1997"
date_basis: "sourced limit: the [demo of Need for Speed II](https://archive.org/details/NFS2SEA) is of 1997; the [list of games in the MultimediaWiki](https://wiki.multimedia.cx/index.php/Electronic_Arts_Formats) says that it uses the format"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "documentation"]
---

# Electronic Arts TGQ

A way of packing pictures in true colour in an [Electronic Arts film](../e/electronic-arts-film.md). It works much like JPEG, but the codes are fixed and simple, and each part of 16 × 16 pixels says how many bytes it has.

## How to recognise it

Blocks `TGQs` or `pQGT` in the film file.

## Versions and variants

- `TGQs` in files with the ending `.tgq`, `pQGT` in files with `.uv`

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`eatgq.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/eatgq.c), [`eaidct.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/eaidct.c) and [`aandcttab.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/aandcttab.c): reader

## Samples

- [MPlayer samples: ea-tgq-uv](http://samples.mplayerhq.hu/game-formats/ea-tgq-uv/): `TITLEAV_truncated.UV` and the folder `tgq`

## Original software

- [Need for Speed II, demo](https://archive.org/details/NFS2SEA), 1997, for Windows
- [Darklight Conflict, demo](https://archive.org/details/dcdemo), 1997, for Windows

## Related formats

- [Electronic Arts film](../e/electronic-arts-film.md): the file around it

## Technical specification

Places count from the start of the data, after name and size of the block. Width and height have the high byte first if the size of the block has.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 2 | width |
| 2 | 2 | height |
| 4 | 1 | quality k |
| 5 | 3 | unknown |
| 8 | | parts |

There are 15 pictures in a second. The parts of 16 × 16 pixels go from left to right and from top to bottom. Each has four squares of 8 × 8 for the brightness (top left, top right, bottom left, bottom right) and one each for the colours Cb and Cr, which have half the width and height.

A part starts with a byte m:

| m | Meaning |
| --- | --- |
| above 12 | m bytes follow with six packed squares |
| 1 | a byte: copy from the last picture. The part starts x = −(upper half) and y = −(lower half) away from its place, where each half is signed from −8 to 7. For the colours the place is halved |
| 3 | three bytes: value of all four squares of brightness, Cb, Cr. Each square has one colour |
| 6 | six bytes: a value for each square |
| 12 | six times a value and a byte without use |

A value d of a square with one colour is signed and gives (d × F[0] + 2056) / 16, limited to 0 to 255.

**Packed square.** The bits are read from the lowest bit of a byte on. First comes the first number, 8 bits, signed. The other 63 follow in the usual zigzag order of JPEG. The next 3 bits, with the first one as the lowest:

| Value | Bits used | Meaning |
| --- | --- | --- |
| 0 | 3 | one 0 |
| 4 | 3 | two times 0 |
| 1, 5 | 2 | 6 more bits: so many times 0 |
| 2 | 3 | 1 |
| 6 | 3 | −1 |
| 3, 7 | 2 | 6 more bits, signed. If they are all 1, 8 more bits, signed, are the number |

This goes on until all 64 are done.

**Factors.** Each number is multiplied by the factor F of its place, and 2048 is added to the first one. With a = 14 × (100 − k) / 100 + 1 and b = 11 × (100 − k) / 100 + 4, and for row r and column c of the square:

F = (a × (r + c) / 14 + b) × A / 1024

All divisions drop the fraction. A is a fixed table for row and column (`ff_inv_aanscales` in FFmpeg). It is 4096 × s(r) × s(c) with s = 1, 0.7210, 0.7654, 0.8504, 1, 1.2728, 1.8478, 3.6245, rounded.

The transform back is the cosine transform of 8 × 8 in the quick form by Arai, Agui and Nakajima in whole numbers, see `eaidct.c`. 4 is added to the first number before, and the result is divided by 16 and limited to 0 to 255.

## Open questions and notes

- This rests on one reader. No search for a second one was made.

## Sources

- Date: the [demo of Need for Speed II](https://archive.org/details/NFS2SEA) is of 1997; the [list of games in the MultimediaWiki](https://wiki.multimedia.cx/index.php/Electronic_Arts_Formats) says that it uses the format
- [`eatgq.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/eatgq.c)
- [`eaidct.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/eaidct.c)
- [`aandcttab.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/aandcttab.c)
