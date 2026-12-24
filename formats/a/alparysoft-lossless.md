---
id: alparysoft-lossless
name: "Alparysoft Lossless (ASLC)"
also_known_as: ["ASLC"]
kinds: ["video"]
extensions: ["avi"]
mime_types: []
platforms: ["Windows"]
developers: ["Alparysoft"]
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
needs: ["date", "official document"]
---

# Alparysoft Lossless (ASLC)

A packing without loss for AVI files. It uses the usual guess from three neighbours and then Huffman codes or LZW.

## How to recognise it

The packing `ASLC` in an AVI file, and the bytes AD DE AD DE at 1064 of the stream format.

## Versions and variants

- Huffman ("real time") or LZW ("maximum compression")

## What opens it

| Program | What it does |
|---|---|
| [PNGCrushCS](https://github.com/Hawkynt/PNGCrushCS) | reads the pictures and writes those with 24 bits |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- PNGCrushCS, [Alparysoft Lossless Codec](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Codecs/Aslc/SPEC.md): description

## Samples

- FFmpeg's sample collection, [`ASLC`](https://samples.ffmpeg.org/V-codecs/ASLC/)

## Original software

- Alparysoft Lossless Video Codec

## Related formats

- [Audio Video Interleave (AVI)](../a/audio-video-interleave.md) is the file around it

## Technical specification

Numbers have the low byte first. The stream format has 1084 bytes: the bitmap head (40), 1024 unused bytes, then:

| Offset | Size | Meaning |
| --- | --- | --- |
| 1064 | 4 | 0xDEADDEAD |
| 1068 | 4 | version, below 4 |
| 1072 | 4 | kind of pixels |
| 1076 | 1 | bit 0 guess, bit 1 half pictures, bit 2 colours as differences |
| 1077 | 1 | way of the guess, 0 |
| 1078 | 1 | bit 0: packed |
| 1079 | 1 | 0 LZW, 3 Huffman |
| 1080 | 1 | longest LZW code: 1 12 bits, 2 16 bits |

A picture has no head. It is three planes, one after the other:

| Kind | Planes | First row |
| --- | --- | --- |
| `RGBY` (24 bits) | green, blue − green, red − green; or without differences green, blue, red | bottom |
| `RGBa` (32 bits) | blue − green, green, red − green | bottom |
| `YUY2`, `YUYV` | Y, U, V, colours with half the width | top |
| `YV12` | Y, V, U, colours with half the width and height | top |

**Huffman:** number of values (4), number of bits (4), a weight for each of the 256 values (1 each), then the bits: words of 4 bytes, low byte first, read from the highest bit.

*The tree.* Sort the 256 values by weight, smallest first, equal ones by value. Take away those with weight 0 from the front, but keep at least two. Then take the first two nodes in the list that have no parent, make a parent (first one 0, second one 1) with the sum of the weights, and put it before the first node of the list, used or not, whose weight is equal or larger, or at the end. Go on until one is left.

**LZW:** codes from the highest bit on, 9 bits at first. 256 clears, 257 is the end, 258 is the first free one. When the next free code is 2ⁿ − 1, the codes get n + 1 bits, up to the limit. New codes are added as long as the next free one is at most 2ⁿ − 1.

**Guess:** with a on the left, b above and c above on the left (0 outside of the plane) the guess p is the median of a, b and a + b − c. The value is p − stored value + 128, cut to 8 bits.

## Open questions and notes

- The maker's program forgets up to 3 bytes at the end of the Huffman bits. The last pixels of a plane can be lost for this reason.
- The width is a multiple of 8, the height is even.

## Sources

- Date: no source
- [Alparysoft Lossless Codec](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Codecs/Aslc/SPEC.md)
