---
id: theora-video
name: "Theora"
also_known_as: []
kinds: ["video"]
extensions: []
mime_types: ["video/theora", "video/ogg"]
platforms: ["any"]
developers: ["Xiph.Org Foundation"]
first_released: "2004"
date_basis: "sourced: [Wikipedia](https://en.wikipedia.org/wiki/Theora), when the form of the stream was frozen; 2004-06-01"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Theora

The free video code of Xiph.Org, made from [VP3](../v/vp3-video.md) of On2. It lies nearly always in Ogg files with the ending `.ogv`.

## How to recognise it

A stream begins with three head packets. The first bytes are 80, 81 and 82 in this order, each followed by the letters `theora`. The first of them is 42 bytes long.

| Container | Code |
|---|---|
| Ogg | the first page of the stream holds only the first head packet |
| AVI | `theo` |
| Matroska | `V_THEORA` |

The codes for AVI and Matroska are those that FFmpeg knows.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/vp3.c) (C) | reads it; writes it with the library of Xiph.Org |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Theora Specification](https://www.theora.org/doc/Theora.pdf): the full description, free. Appendix B has the tables of VP3
- [vp3.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/vp3.c) of FFmpeg

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [On2 VP3](../v/vp3-video.md), the base
- [Ogg video](../o/ogg-video.md), the usual container
- [VP8](../v/vp8-video.md), a later free video code from the same line

## Technical specification

All fields have the highest bit first, unlike in Vorbis. Spare bits at the end of a packet are 0.

### Head packets

Each begins with a byte for the kind (80 = stream head, 81 = comments, 82 = tables) and `theora`. A packet whose first bit is 0 is a frame.

**Stream head**

| Bits | Meaning |
|---|---|
| 8, 8, 8 | version: 3, 2 and 0 or 1 |
| 16 | width in macroblocks of 16 pixels |
| 16 | height in macroblocks |
| 24, 24 | width and height of the part to show |
| 8, 8 | place of that part, counted from the lower left corner |
| 32, 32 | frames per second as a fraction |
| 24, 24 | shape of a pixel as a fraction; 0 = not known |
| 8 | colour space: 0 = not given, 1 = Rec. 470M, 2 = Rec. 470BG |
| 24 | bits per second, only a hint |
| 6 | quality, only a hint |
| 5 | key frame shift, see "In Ogg files" |
| 2 | colour sampling: 0 = 4:2:0, 2 = 4:2:2, 3 = 4:4:4 |
| 3 | 0 |

**Comments:** the name of the writing program, the number of comments, then the comments, as `NAME=value` in UTF-8. Every length and the number have 32 bits with the low byte first, as in Vorbis.

**Tables:** 64 limits for the edge filter, 64 scales for the AC values, 64 scales for the DC values, up to 384 base matrices of 64 bytes, a list that says which matrix serves which quantizer, and 80 Huffman trees. In a tree a 1 bit is a leaf with a 5-bit number, and a 0 bit has two branches, the one for 0 first. A quantizer matrix is made for each of the 64 quality steps as scale × base / 100, times 4, held between a lowest value and 4096.

### Picture

The origin is the lower left corner. The planes are Y, Cb and Cr. Blocks have 8 × 8 pixels. Super blocks have 4 × 4 blocks, walked along a Hilbert curve. A macroblock has 2 × 2 blocks of brightness and the colour blocks for them.

### Frame

| Bits | Meaning |
|---|---|
| 1 | 0 |
| 1 | 0 = key frame, 1 = frame that needs others |
| 6 | quality step |
| 1, 6, 1, 6 | a 1 bit means that another quality step follows; at most three in all |
| 3 | 0, only in key frames |

Then come, in frames that need others: which blocks are stored (as run lengths, first for super blocks, then for blocks), the kind of each macroblock, and the vectors. In all frames follow the choice of the quality step for each block, if there is more than one, and the coefficients.

A macroblock is one of eight kinds: from the last frame without a vector, inside the picture, with a new vector, with the last vector, with the one before it, from the golden frame without and with a vector, and with four vectors. The golden frame is the last key frame. Vectors count half pixels, from −31 to 31.

The coefficients are stored in 64 passes, one for each place in zigzag order, over all stored blocks. There are 32 codes: ends of one or many blocks, runs of zeros, values up to ±580, and zeros followed by a small value. The DC value is stored as a difference from the neighbours.

### In Ogg files

The place number of a page is the number of the last key frame, moved left by the key frame shift, plus the number of frames since. Frames count from 1 since version 3.2.1 and from 0 before.

## Open questions and notes

- No reader that is independent of FFmpeg was compared. The library of Xiph.Org was not read.

## Sources

- [Theora Specification](https://www.theora.org/doc/Theora.pdf)
- [vp3.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/vp3.c)
