---
id: electronic-arts-cmv
name: "Electronic Arts CMV"
also_known_as: ["CMV", "EA CMV"]
kinds: ["video", "animation"]
extensions: ["cmv"]
mime_types: []
platforms: ["DOS"]
developers: ["Electronic Arts"]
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
needs: ["date", "samples", "original software", "official document"]
---

# Electronic Arts CMV

The simplest way of packing pictures in an [Electronic Arts film](../e/electronic-arts-film.md), with 256 colours. Squares of 4 × 4 pixels are copied from one of the last two pictures or stored plainly.

## How to recognise it

Blocks `MVIh` and `MVIf` in the film file.

## Versions and variants

- None known

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`eacmv.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/eacmv.c): reader

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Electronic Arts film](../e/electronic-arts-film.md): the file around it

## Technical specification

Numbers have the low byte first. Places count from the start of the data, after name and size of the block.

**MVIh**

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | unknown |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | 2 | unknown |
| 10 | 2 | pictures in a second. 0: not given |
| 12 | 2 | first colour s |
| 14 | 2 | number n of colours |
| 16 | 3 × n | red, green, blue, 8 bits each, for the colours from s on |

A new `MVIh` can stand before any picture.

**MVIf**

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 1 | bit 0: 0 whole picture, 1 picture with changes |
| 1 | 1 | unknown |
| 2 | | data |

**Whole picture:** width × height bytes, row by row from the top.

**Picture with changes:** first a byte for each square of 4 × 4 pixels, from left to right and from top to bottom (width × height / 16 bytes), then further bytes, which are used up in the order of the squares.

| Byte of the square | Meaning |
| --- | --- |
| below 0xFF | copy from the last picture |
| 0xFF | read a further byte. If it isn't 0xFF, copy from the picture before the last. If it is 0xFF, 16 pixels follow, row by row |

The byte of a copy holds the way to go: x = lower half − 7, y = upper half − 7. Pixels taken from outside the picture are 0.

## Open questions and notes

- This rests on one reader. No search for a second one was made.

## Sources

- Date: no source
- [`eacmv.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/eacmv.c)
