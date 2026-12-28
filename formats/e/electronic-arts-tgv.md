---
id: electronic-arts-tgv
name: "Electronic Arts TGV"
also_known_as: ["TGV", "EA TGV", "TCQ"]
kinds: ["video", "animation"]
extensions: ["tgv"]
mime_types: []
platforms: ["DOS"]
developers: ["Electronic Arts"]
first_released: "<=1995"
date_basis: "sourced limit: the [demo of CyberMage](https://archive.org/details/cybermage-shareware-mission-us-1995-dos-2.03) is of 1995; the [list of games in the MultimediaWiki](https://wiki.multimedia.cx/index.php/Electronic_Arts_Formats) says that the game uses the format"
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

# Electronic Arts TGV

A way of packing pictures with 256 colours in an [Electronic Arts film](../e/electronic-arts-film.md). Whole pictures are packed as one run of bytes. In the others each square of 4 × 4 pixels is a number that names a copy from the last picture or a square from a list.

## How to recognise it

Blocks `kVGT` and `fVGT` in the film file.

## Versions and variants

- None known

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`eatgv.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/eatgv.c): reader

## Samples

- [Demo of Privateer 2](https://archive.org/details/P2DEMO_201407): `MOVIES/ORIGIN.TGV`, `INTEL_S.TGV`, `HERMES_L.TGV`, `1_S.TGV` and others
- [MPlayer samples: ea-tgv](http://samples.mplayerhq.hu/game-formats/ea-tgv/): films of several games

## Original software

- [Privateer 2: The Darkening, demo](https://archive.org/details/P2DEMO_201407), Origin, 1996, for DOS
- [NBA Live 96](https://archive.org/details/NBA_Live_96_1996_Electronic_Arts), for DOS
- [CyberMage: Darklight Awakening, demo](https://archive.org/details/cybermage-shareware-mission-us-1995-dos-2.03), Origin, 1995, for DOS

## Related formats

- [Electronic Arts film](../e/electronic-arts-film.md): the file around it
- [Wing Commander III film (MVE)](../w/wing-commander-3-mve.md): describes the same commands for packed bytes

## Technical specification

Numbers have the low byte first unless it says otherwise. Places count from the start of the data, after name and size of the block. There are 15 pictures in a second.

**kVGT, whole picture**

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 2 | width |
| 2 | 2 | height |
| 4 | 2 | unknown |
| 6 | 2 | number n of colours |
| 8 | 4 | unknown |
| 12 | 3 × n | red, green, blue, 8 bits each, from colour 0 on |
| 12 + 3 × n | | packed pixels |

The packed pixels start with 2 bytes, or with 5 if bit 0 of the first one is 1. Then come the size after unpacking (3, high byte first) and the commands. They are the same as those for new pixels on [Wing Commander III film (MVE)](../w/wing-commander-3-mve.md), and end when the size is reached. In the command bytes 0xFC to 0xFF nothing marks an end here. The pixels are the rows from top to bottom.

**fVGT, picture with changes**

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 2 | number v of vectors |
| 2 | 2 | number p of plain squares |
| 4 | 2 | number q of packed squares |
| 6 | 2 | bits of a number in the picture |
| 8 | 4 | unknown |
| 12 | | vectors, filled up to a multiple of 4 bytes |
| | 16 × p | plain squares, 16 pixels each, row by row |
| | 8 × q | packed squares |
| | | numbers of the squares in the picture |

All bits are read from the lowest bit of a byte on, and a number has its lowest bit first.

- A vector has x and y, 10 bits each, signed.
- A packed square has 4 colours of 8 bits and then 2 bits for each pixel. The pixels are stored backwards, from the bottom right one to the top left one.
- The numbers of the squares follow right after the packed squares, from left to right and from top to bottom. A number below v is a vector: copy the square from the last picture, moved by x and y. From v on it is a plain square, and from v + p on a packed one.

## Open questions and notes

- This rests on one reader. No search for a second one was made.

## Sources

- Date: the [demo of CyberMage](https://archive.org/details/cybermage-shareware-mission-us-1995-dos-2.03) is of 1995; the [list of games in the MultimediaWiki](https://wiki.multimedia.cx/index.php/Electronic_Arts_Formats) says that the game uses the format
- [`eatgv.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/eatgv.c)
