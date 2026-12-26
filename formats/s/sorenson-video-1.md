---
id: sorenson-video-1
name: "Sorenson Video 1"
also_known_as: ["SVQ1", "Sorenson Vector Quantizer"]
kinds: ["video"]
extensions: []
mime_types: []
platforms: ["Classic Mac OS", "Windows"]
developers: ["Sorenson Vision"]
first_released: "1998"
date_basis: "sourced: [Wikipedia](https://en.wikipedia.org/wiki/Sorenson_codec), with QuickTime 3; 1998-03-30"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "specification"]
---

# Sorenson Video 1

The video code of QuickTime 3 and 4. Apple used it for the trailers on its site. It builds blocks from short lists of patterns that are added up.

## How to recognise it

In QuickTime files the code is `SVQ1`, `svq1` or `svqi`, in AVI files `svq1`. The first 22 bits of a frame are a code of which only 20, 30, 40, 50, 60 and 70 (hex) are known.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/svq1dec.c) (C) | reads and writes it |
| [NihAV](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-qt/src/codecs/svq1.rs) (Rust) | reads it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [svq1dec.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/svq1dec.c) and [svq1.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/svq1.c) of FFmpeg
- [svq1.rs](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-qt/src/codecs/svq1.rs) of NihAV

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [QuickTime movie (MOV)](../q/quicktime-movie.md), where these streams lie
- [Sorenson Video 3](../s/sorenson-video-3.md), the later code of the same maker, built in another way
- [Sorenson Spark](../s/sorenson-spark.md), the Flash code of the same maker
- [Cinepak](../c/cinepak.md), another video code of QuickTime films

## Technical specification

All fields have the highest bit first. The planes Y, U and V are stored one after the other. The colour planes have a quarter of the width and of the height. Each plane is filled up to a multiple of 16.

### Frame head

| Bits | Meaning |
|---|---|
| 22 | frame code |
| 8 | time number |
| 2 | 0 = key frame, 1 = needs the last frame, 2 = the same, but no later frame needs it |

If the frame code isn't 20, the bytes 4 to 19 are mixed. They are four words of 32 bits. In each the two halves are swapped, and then it is XORed with another word of the frame: the first with that at byte 32, the next with those at 28, 24 and 20.

A key frame goes on:

| Bits | Meaning |
|---|---|
| 16 | checksum (CRC-16 of the CCITT); only with the codes 50 and 60 |
| 8 … | a text with its length, mixed with a table; only with the codes 40, 60 and 70 |
| 2, 2, 1 | not known |
| 3 | size: 0 = 160 × 120, 1 = 128 × 96, 2 = 176 × 144, 3 = 352 × 288, 4 = 704 × 576, 5 = 240 × 180, 6 = 320 × 240, 7 = width and height follow with 12 bits each |

All frames go on:

| Bits | Meaning |
|---|---|
| 1 | checksums are used; then follow a bit for the packets, a bit for the planes, and 2 bits 0 |
| 1 | more fields follow: 1, 4, 1 and 2 bits, then 8 more bits as long as a bit before them is 1 |

### Blocks

Each plane is cut in blocks of 16 × 16. In a key frame all are coded by themselves. In other frames a code comes first: 1 = leave as it was, 01 = one vector, 001 = four vectors, 000 = coded by itself.

Then the block is split in halves as long as a bit is 1: 16 × 16, 16 × 8, 8 × 8, 8 × 4, 4 × 4, 4 × 2. All parts of one size come before the next smaller size. A part that isn't split has:

1. A code for the number of patterns, 0 to 6, or for "nothing": then the part is 0 in a block coded by itself, and stays as the vector gives it in the others. The two largest sizes can have no patterns.
2. The mean value, 0 to 255, or −256 to 255 for a difference.
3. For each pattern 4 bits. They choose one of 16 patterns from the list for this size and this step. The patterns are added.

There are separate lists for blocks coded by themselves and for differences. Vectors count half pixels, x first, and are stored as the difference from the middle one of three neighbours.

## Open questions and notes

- An old writer swapped the mean values −128 and 128. FFmpeg tries to notice this.
- The mixed text of the head has no use in the readers.
- Still to find: the meaning of some bits in the head

## Sources

- [svq1dec.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/svq1dec.c)
- [svq1.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/svq1.c)
- [svq1.rs](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-qt/src/codecs/svq1.rs)
