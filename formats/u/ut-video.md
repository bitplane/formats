---
id: ut-video
name: "Ut Video"
also_known_as: ["Ut Video Codec Suite"]
kinds: ["video"]
extensions: []
mime_types: []
platforms: ["Windows"]
developers: ["Takeshi Umezawa"]
first_released: "2008"
date_basis: "sourced: [Wikipedia](https://en.wikipedia.org/wiki/Ut_Video_Codec_Suite)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "versions"]
---

# Ut Video

A family of fast codecs that keep every pixel exact, for editing. The picture is cut into slices that can be read side by side. The stream lies in AVI and other files.

## How to recognise it

In AVI files the four letters of the codec say everything: `U`, then the way of packing, then the colours.

## Versions and variants

| First two letters | Way of packing |
|---|---|
| `UL` | 8 bits per value, Huffman codes |
| `UQ` | "Pro": 10 bits per value, Huffman codes |
| `UM` | "SymPack" (T2): 8 bits per value, groups of eight values with the same number of bits |

| Last two letters | Colours |
|---|---|
| `RG`, `RA` | RGB, without and with transparency |
| `Y0`, `Y2`, `Y4` | brightness and colour by BT.601, sampled 4:2:0, 4:2:2, 4:4:4 |
| `H0`, `H2`, `H4` | the same by BT.709 |

Not every pair exists. FFmpeg lists for `UL` all of them, for `UQ` `Y0`, `Y2`, `RG` and `RA`, and for `UM` all but the two with 4:2:0.

## What opens it

| Program | What it does |
|---|---|
| [Ut Video](https://github.com/umezawatakeshi/utvideo/blob/7bc7b781a70b5db589804e5a9872ccac6dd80738/README.md) (C++) | the original; a codec for Windows |
| [FFmpeg](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/utvideodec.c) (C) | reads most of it, see the notes; also writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [UL00Codec.cpp](https://github.com/umezawatakeshi/utvideo/blob/7bc7b781a70b5db589804e5a9872ccac6dd80738/utv_core/UL00Codec.cpp), [UQ00Codec.cpp](https://github.com/umezawatakeshi/utvideo/blob/7bc7b781a70b5db589804e5a9872ccac6dd80738/utv_core/UQ00Codec.cpp), [UM00Codec.cpp](https://github.com/umezawatakeshi/utvideo/blob/7bc7b781a70b5db589804e5a9872ccac6dd80738/utv_core/UM00Codec.cpp) and [HuffmanCode.cpp](https://github.com/umezawatakeshi/utvideo/blob/7bc7b781a70b5db589804e5a9872ccac6dd80738/utv_core/HuffmanCode.cpp) of the original
- [utvideodec.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/utvideodec.c) of FFmpeg

## Samples

None recorded yet.

## Original software

Ut Video Codec Suite.

## Related formats

- [Audio Video Interleave (AVI)](../a/audio-video-interleave.md), where these streams mostly lie
- [Huffyuv](../h/huffyuv.md), [Lagarith Lossless Codec](../l/lagarith.md) and [MagicYUV](../m/magicyuv.md), other codecs with the same aim

## Technical specification

Numbers have the low byte first.

### Bytes after the picture head

| Offset | Size | `UL` | `UQ` | `UM` |
|---|---|---|---|---|
| 0 | 4 | version of the encoder | the same | the same |
| 4 | 4 | four letters of the format before packing | the same | the same |
| 8 | 4 | length of the frame info, 4 | – | way of packing (2 = groups of eight), slices − 1, flags, 0 |
| 12 | 4 | flags | – | 0 |

Flags of `UL`: bits 0–1 way of packing (0 none, 1 Huffman), bit 11 interlaced, bits 24–31 slices − 1.
Flags of `UM`: 1 = widths are packed once more, 2 = frames may be differences to the last one.

### Planes and slices

The planes are Y, U, V, or green, blue, red and transparency. Blue and red are the difference to green, plus 128. Each slice is a band of full lines and is predicted alone; the bands are cut at height × n / slices. With 4:2:0 a band of brightness has an even number of lines.

### Frame of `UL`

For each plane:

1. 256 bytes with the length of the code for each value. 255 = the value doesn't occur, 0 = the plane has only this value.
2. For each slice 4 bytes: where its data end, from the start of the data of this plane.
3. The data: 32-bit numbers, bits read from the highest.

The last 4 bytes of the frame are the frame info. Bits 8–9 are the way of predicting: 0 none, 1 left, 2 gradient, 3 median.

### Frame of `UQ`

The frame starts with four bytes: 0, way of predicting, slices − 1, 0. For each plane come the ends of the slices, the data, and then 1024 lengths of codes.

### Codes

Longer codes come before shorter ones when counted up from 0. Inside one length the highest value comes first.

### Frame of `UM`

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | 1 = whole picture, 2 = difference to the last one |
| 1 | 1 | 1 = the widths are packed with LZ4 |
| 2 | 2 | 0 |
| 4 | 4 | where the list of sizes starts, from byte 8 |
| 8 | | values of all slices, then widths of all slices, then the list: size of all widths together, size of the values of each slice, size of the widths of each slice |

Every eight values have a width of 3 bits: 0 means eight zeros, n means n + 1 bits for each value. Bits are read from the lowest.

### Predicting

The first value of a slice is predicted as 128 (512 with 10 bits).

- **Left:** the value before, also across the end of a line.
- **Gradient:** left + above − above left. The first pixel of a line goes by the one above.
- **Median:** the middle one of left, above, and left + above − above left.

In interlaced pictures two lines count as one.

## Open questions and notes

- FFmpeg doesn't know all forms of the original: not the packing by FSE (value 2 in the flags of `UL`), not gradient with 10 bits, and of `UM` not the difference frames and not the widths with LZ4.
- Still to find: the number of the encoder version in the head

## Sources

- [UL00Codec.cpp](https://github.com/umezawatakeshi/utvideo/blob/7bc7b781a70b5db589804e5a9872ccac6dd80738/utv_core/UL00Codec.cpp)
- [UQ00Codec.cpp](https://github.com/umezawatakeshi/utvideo/blob/7bc7b781a70b5db589804e5a9872ccac6dd80738/utv_core/UQ00Codec.cpp)
- [UM00Codec.cpp](https://github.com/umezawatakeshi/utvideo/blob/7bc7b781a70b5db589804e5a9872ccac6dd80738/utv_core/UM00Codec.cpp)
- [HuffmanCode.cpp](https://github.com/umezawatakeshi/utvideo/blob/7bc7b781a70b5db589804e5a9872ccac6dd80738/utv_core/HuffmanCode.cpp)
- [utvideodec.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/utvideodec.c)
