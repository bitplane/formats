---
id: tiertex-seq
name: "Tiertex SEQ"
also_known_as: ["Flashback SEQ"]
kinds: ["animation"]
extensions: ["seq"]
mime_types: []
platforms: ["DOS"]
developers: ["Tiertex"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool; library"
status: researched
needs: ["date", "samples"]
---

# Tiertex SEQ

Films with sound in the version of the game Flashback that came on CD-ROM for DOS. They have 256 × 128 pixels in 256 colours, and 25 pictures in a second.

## How to recognise it

There is no mark. The first 256 bytes are zeros, and the next two aren't both zero.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found from the maker.

- FFmpeg: [`tiertexseq.c`](https://github.com/FFmpeg/FFmpeg/blob/2e805fa820716a8576a967d7dd919cbc56bd5345/libavformat/tiertexseq.c) and [`tiertexseqv.c`](https://github.com/FFmpeg/FFmpeg/blob/2e805fa820716a8576a967d7dd919cbc56bd5345/libavcodec/tiertexseqv.c), source of a reader

## Samples

The files are part of the game.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

From the source of FFmpeg. Numbers have the low byte first.

The file consists of pieces of 6144 bytes. The data of a picture is spread over several pieces, so a player collects it in up to 30 stores. The first piece has 256 zeros and then the size of each store (2 bytes each), with a 0 at the end of the list.

**Every other piece** begins with:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | place of the sound, or 0 |
| 2 | 2 | place of the palette, or 0 |
| 4 | 1 | store that is complete now and is shown, or 255 for none |
| 5 | 1 each | stores for the three parts that follow |
| 8 | 2 each | places of the three parts, 0 for none, and the place where the last one ends |

All places are counted from the start of the piece. Each part is added to the end of its store. A store is empty again once it has been shown.

The first 100 of these pieces only fill the stores. After them each piece gives one picture and its sound. The film ends at a piece without sound.

**Sound.** 882 values of 2 bytes with sign, high byte first, 22,050 in a second.

**Palette.** 256 colours of 3 bytes for red, green and blue, from 0 to 63.

**Picture.** It is divided into blocks of 8×8 pixels, from left to right and from the top down. First come 128 bytes with 2 bits for each block, highest bits first:

| Value | Block |
|---|---|
| 0 | as in the picture before |
| 1 | packed, see below |
| 2 | 64 bytes, row by row |
| 3 | single pixels: a byte with the place, and a byte with the colour. Bits 0 to 2 of the place are x, bits 3 to 5 are y, and bit 7 marks the last pixel |

A packed block begins with one byte:

- **1 to 127:** that many colours follow, one byte each. Then each of the 64 pixels has the number of its colour in this list, row by row, highest bits first. A number has as many bits as the last one in the list needs, but at least one.
- **129, 133 and so on** (bit 7 set, the low two bits are 1): runs, row by row.
- **130, 134 and so on** (bit 7 set, the low two bits are 2): runs, column by column.

Runs begin with a list of numbers of 4 bits, with sign, high half of the byte first. The list ends when the numbers without their signs add up to 64 or more. The data starts at the next whole byte. For a number below 0, one byte is repeated that many times. For a number above 0, that many bytes are copied.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [`tiertexseq.c`](https://github.com/FFmpeg/FFmpeg/blob/2e805fa820716a8576a967d7dd919cbc56bd5345/libavformat/tiertexseq.c)
- [`tiertexseqv.c`](https://github.com/FFmpeg/FFmpeg/blob/2e805fa820716a8576a967d7dd919cbc56bd5345/libavcodec/tiertexseqv.c)
