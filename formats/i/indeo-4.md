---
id: indeo-4
name: "Intel Indeo Video Interactive 4"
also_known_as: ["IV41", "Indeo 4"]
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

# Intel Indeo Video Interactive 4

The fourth video code of Intel, with bands, tiles and transparency. It has little in common with [Indeo 3](../i/indeo-3.md); [Indeo 5](../i/indeo-5.md) is close to it.

## How to recognise it

In AVI files the code is `IV41`. The first 18 bits of a frame, lowest bit first, are 3FFF8 (hex), so a frame begins with F8 FF and the two lowest bits of the third byte are 1.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/indeo4.c) (C) | reads it |
| [NihAV](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-indeo/src/codecs/indeo4.rs) (Rust) | reads it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [indeo4.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/indeo4.c) and [ivi.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/ivi.c) of FFmpeg
- [indeo4.rs](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-indeo/src/codecs/indeo4.rs) and [ivi.rs](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-indeo/src/codecs/ivi.rs) of NihAV

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Intel Indeo Video Interactive 5](../i/indeo-5.md), the follower
- [Intel Indeo 3](../i/indeo-3.md), the forerunner
- [Audio Video Interleave (AVI)](../a/audio-video-interleave.md), where these streams lie

## Technical specification

All fields have the lowest bit first.

### Frame head

| Bits | Meaning |
|---|---|
| 18 | 3FFF8 (hex) |
| 3 | kind: 0, 1 = whole frame, 2 = needs the last one, 3 = needs both neighbours, 4 = like 2, but no later frame needs it, 5, 6 = empty |
| 1 | transparency |
| 1 | 0 |
| 1, 24 | a bit, then the size of the data if it is 1 |
| 1, 32 | a bit, then a word that locks the film with a password; not in empty frames, which end here |
| 3 | size: 0 = 640 × 480, 1 = 320 × 240, 2 = 160 × 120, 3 = 704 × 480, 4 = 352 × 240, 5 = 352 × 288, 6 = 176 × 144, 7 = height and width follow with 16 bits each |
| 1, 4, 4 | a bit, then height and width of the tiles: (n + 1) × 32, or 15 = the whole picture |
| 2 | colour: 0 = a quarter of the width and of the height |
| 2 | bands of brightness: 3 = one; 2 and then four times 3 = four |
| 2 | bands of colour, in the same way |
| 1, 20 | a bit, then the number of the frame |
| 1, 8 | a bit, then the time to decode it |
| 1 … | a bit, then the Huffman table for macroblocks |
| 1 … | a bit, then the Huffman table for blocks |
| 1, 3 | a bit, then the number of the table for runs and values, else 8 |
| 1, 1 | not known; the quantizer can be taken over |
| 5 | quantizer |
| 1, 3 | a bit, then a value of unknown use |
| 1, 16 | a bit, then a checksum |
| 1, 8 … | more fields as long as the bit before them is 1 |
| 1 | the frame has damaged blocks |

Then the reader goes on at the next whole byte. A Huffman table is told with 3 bits: 0 to 6 = a fixed one, 7 = its own, with 4 bits for the number of rows and 4 bits for each row.

### Bands

| Bits | Meaning |
|---|---|
| 2, 4 | plane and number of the band |
| 1 | the band is empty |
| 1, 16 | a bit, then the size of the head |
| 2 | vectors: 0 = whole pixels, 1 = halves |
| 1, 16 | a bit, then a checksum |
| 2 | size of macroblocks and blocks: 0 = 16 and 8, 1 = 8 and 8, 2 = 4 and 4 |
| 1, 1 | vectors, then quantizer changes are taken from the first band |
| 5 | quantizer |
| 1 | the transform stays as it was. If 0, or in frames of kind 0: 5 bits transform, 4 bits scan order, 5 bits quantizer matrix |

After them come a Huffman table, the table for runs and values, and up to 61 swaps in that table. A band has 18 transforms to choose from: Haar, slant and cosine, in 8 × 8 and 4 × 4, some only along rows or columns, and none at all. Four bands are put together with the Haar transform.

### Tiles

Each tile has a bit "empty", or a bit and 8 bits for its size (FF = 24 more bits). Then come the heads of all its macroblocks, and at the next whole byte the blocks. A block has Huffman codes, each for a run of zeros and a value. The DC value of blocks in whole frames is a difference from the block before.

### Two frames in one chunk

After a frame of kind 0 a text that ends with 00 and a second frame, of kind 2, can follow in the same chunk. FFmpeg looks for it, because films with kind 3 are sent like this. It steps back from the end of the text to a multiple of 4 bytes and finds the second frame 8 bytes after that.

## Open questions and notes

- The cosine transforms and two others aren't in FFmpeg, which asks for samples.
- The added fields at the end of the head are read once by NihAV, and again and again by FFmpeg.
- Still to find: three of the transforms

## Sources

- Date: no source
- [indeo4.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/indeo4.c)
- [ivi.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/ivi.c)
- [indeo4.rs](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-indeo/src/codecs/indeo4.rs)
- [ivi.rs](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-indeo/src/codecs/ivi.rs)
