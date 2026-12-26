---
id: indeo-5
name: "Intel Indeo Video Interactive 5"
also_known_as: ["IV50", "Indeo 5"]
kinds: ["video"]
extensions: []
mime_types: []
platforms: ["Windows"]
developers: ["Intel"]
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
needs: ["date", "samples", "specification"]
---

# Intel Indeo Video Interactive 5

The last video code of the Indeo line. It keeps the bands and tiles of [Indeo 4](../i/indeo-4.md) and moves most settings into a group head in the key frames.

## How to recognise it

In AVI files the code is `IV50`. The lowest five bits of the first byte of a frame are 1.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/indeo5.c) (C) | reads it |
| [NihAV](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-indeo/src/codecs/indeo5.rs) (Rust) | reads it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [indeo5.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/indeo5.c) and [ivi.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/ivi.c) of FFmpeg
- [indeo5.rs](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-indeo/src/codecs/indeo5.rs) and [ivi.rs](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-indeo/src/codecs/ivi.rs) of NihAV

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Intel Indeo Video Interactive 4](../i/indeo-4.md), the forerunner
- [Audio Video Interleave (AVI)](../a/audio-video-interleave.md), where these streams lie

## Technical specification

All fields have the lowest bit first.

### Frame head

| Bits | Meaning |
|---|---|
| 5 | 1F (hex) |
| 3 | kind: 0 = key frame, 1 = needs the last one, 2 = the same, only for a finer picture, 3 = the same, but no later frame needs it, 4 = empty |
| 8 | number of the frame |

A key frame goes on with the group head:

| Bits | Meaning |
|---|---|
| 8 | flags (hex): 1 = size of this head, 2 = colour with half width and height, 8 = transparency, 20 = lock word, 40 = tiles |
| 16 | size of the head, if flag 1 |
| 32 | word that locks the film, if flag 20 |
| 2 | size of the tiles, 64 × 2ⁿ, if flag 40 |
| 2 | bands of brightness, n × 3 + 1; only 1 and 4 are used |
| 1 | bands of colour, n × 3 + 1; only 1 is used |
| 4 | size: 0 to 6 as in Indeo 4, 7 = 240 × 180, 8 = 640 × 240, 9 = 704 × 240, 10 = 80 × 60, 11 = 88 × 72, 15 = height and width follow with 13 bits each |
| 1, 1, 1, 1, 2 | for each band of brightness, then once for colour: half-pixel vectors, macroblock (0 = twice the block), block (0 = 8, 1 = 4), other transform (0), end (0) |
| 3, 1, 24 | if flag 8: 0, a bit, and a colour if it is 1 |
| 23 | from the next whole byte on: not known |
| 1, 16 … | a bit, then words of 16 bits as long as their top bit is 1 |

The colour planes have a quarter of the width and of the height, rounded up. Both readers refuse flag 2.

All frames but the empty ones go on:

| Bits | Meaning |
|---|---|
| 8 | flags (hex): 1 = size, 8 = quantizer changes also in empty macroblocks, 10 = checksum, 20 = more fields, 40 = its own Huffman table for macroblocks, 80 = band heads hold a size |
| 24 | size, if flag 1 |
| 16 | checksum, if flag 10 |
| … | the Huffman table, as in Indeo 4 |
| 3 | not known |

### Bands

| Bits | Meaning |
|---|---|
| 8 | flags (hex): 1 = empty, 2 = vectors are taken over, 4 = quantizer changes are stored, 8 = they are taken over, 10 = swaps, 20 = more fields, 40 = number of the table for runs and values, 80 = its own Huffman table for blocks |
| 24 | size; see the notes |
| 8, 16 each | swaps in the table for runs and values, if flag 10 |
| 3 | table for runs and values, if flag 40, else 8 |
| … | Huffman table, if flag 80 |
| 1, 16 | a bit, then a checksum |
| 5 | quantizer, 0 to 23 |

The transform is fixed. A single band and the first of four use slant 8 × 8, the second slant along the rows, the third slant along the columns, the fourth none, and colour slant 4 × 4. Four bands are put together with the 5/3 wavelet. Tiles and blocks are as in Indeo 4.

## Open questions and notes

- **The readers differ on the size of a band.** FFmpeg reads it if flag 80 of the frame is set, NihAV if flag 80 of the band is set.
- Still to find: some fields of the head

## Sources

- Date: no source
- [Indeo](https://en.wikipedia.org/wiki/Indeo), Wikipedia: place in the line of Intel codecs
- [indeo5.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/indeo5.c)
- [ivi.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/ivi.c)
- [indeo5.rs](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-indeo/src/codecs/indeo5.rs)
- [ivi.rs](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-indeo/src/codecs/ivi.rs)
