---
id: vividas-viv
name: "Vividas VIV"
also_known_as: ["Vividas"]
kinds: ["video"]
extensions: ["viv"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["Vividas"]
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
needs: ["date", "samples", "original software", "documentation"]
---

# Vividas VIV

A film for the player of Vividas, which ran from a web page without being installed. The pictures are in VP6 and the sound in Vorbis. All of it is mixed with a number so that other programs can't read it at once.

## How to recognise it

The text `vividas03` at the start.

## Versions and variants

- None known

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`vividas.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/vividas.c): reader
- PNGCrushCS, [`SPEC.md`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Vividas/SPEC.md): description

## Samples

None recorded yet.

## Original software

Not found. The [support page](https://web.archive.org/web/20100107215948/http://www.vividas.com:80/support/) of the maker (archived copy of January 2010) says that no player has to be installed, so there was none to download. archive.org was searched for Vividas.

## Related formats

- [On2 VP6](../v/vp6-video.md), the code of the pictures

## Technical specification

**Numbers.** Many numbers have a free length: 7 bits in each byte, highest ones first, and the highest bit of a byte is 1 if another one follows. They are called N here. Other numbers have the low byte first.

**Head**

| Size | Meaning |
| --- | --- |
| 9 | `vividas03` |
| N | size of the head, counted from here |
| 1 | number of films, 1 |
| 1 + t | size t of a text, and the text |
| 187 | block with a hidden number k |
| 4 | unknown |
| | blocks up to the end of the head: size N, which counts from its own first byte, kind (1), data |

A block of kind 22 has 187 bytes with a second hidden number and a size (4). If that size isn't 0, a text that FFmpeg skips follows the head, mixed with that second number.

The hidden number has 32 bits, which stand at places of the 187 bytes given by a table (`decode_key` in FFmpeg).

**Mixing.** Everything after the head is mixed by XOR with numbers of 4 bytes: the first is k, and each following one is larger by k. The description of the tracks starts with k, and the list after it goes on where that one ends. Every block of the film starts again with k.

**Tracks:** size N, then byte 1, groups to skip (N of them, each with a count and as many pairs of bytes), and a byte for the number of streams. Then:

- N as the size of a part, 2, number of pictures streams (1), always 1
- for it: N as the size, 3, a byte, time of a picture above the line (4) and below it (4), number of pictures (4), width (2), height (2)
- N as the size of a part, 4, number of sound tracks (1), 0 or 1
- for it: N as the size, 5, kind (1), second kind (2), channels (2), samples in a second (4), 10 bytes, a size and as many bytes, a byte, and then N, 19, N, a count, as many sizes N, and the three heads of Vorbis

**List:** size N, byte 12, number of blocks N, and for each its size N and number of pictures N. The blocks follow the list without gaps.

**Block:** `SB`, size N, a byte, number of its first picture N, then for each picture a size N and a byte, then N and a byte. The pictures follow:

- with the byte 1: size N, and the picture in VP6
- with the byte 0: size N of the picture, a size N, the picture, then pairs of N, the start of a piece of sound and its size when unpacked, up to a start of 0 that isn't the first, and then the pieces of sound in Vorbis

A picture is a key picture if the highest bit of its first byte is 0.

## Open questions and notes

- PNGCrushCS follows FFmpeg, and looked at four real files. It gives a byte 1 after the size of a block and calls the text after the number of films one that ends with 0.

## Sources

- Date: no source
- [`vividas.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/vividas.c)
- [`SPEC.md`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Vividas/SPEC.md)
