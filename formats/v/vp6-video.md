---
id: vp6-video
name: "On2 VP6"
also_known_as: ["VP5", "VP6", "VP60", "VP61", "VP62"]
kinds: ["video"]
extensions: []
mime_types: []
platforms: ["any"]
developers: ["On2 Technologies"]
first_released: "2003"
date_basis: "sourced: [Wikipedia](https://en.wikipedia.org/wiki/VP6); 2003-05"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# On2 VP6

The video code of Flash Player 8 and of many games of Electronic Arts. This page also covers VP5, which uses the same plan with another frame head and coarser vectors.

## How to recognise it

A key frame of VP6 has the top bit of the first byte clear, and the upper five bits of the second byte are 6, 7 or 8. Else the code of the container tells it.

| Container | Code |
|---|---|
| AVI | `VP50` (VP5); `VP60`, `VP61`, `VP62` (VP6); `VP6F`, `FLV4` (Flash form); `VP6A` (with transparency) |
| Flash Video, SWF | codec 4; 5 with transparency |

The AVI codes are those that FFmpeg knows.

## Versions and variants

- **VP5:** the whole frame head is in the arithmetic code. Vectors count half pixels.
- **VP6.0, 6.1, 6.2:** versions 6, 7 and 8 in the key frame. Version 8 can choose the filter for vectors.
- **Simple and advanced profile:** the simple one keeps its coefficients in a part of their own.
- **Flash form:** the picture is stored from the top; in AVI it is stored upside down.
- **With transparency:** a second picture holds it.

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/vp6.c) (C) | reads VP5 and VP6 |
| [NihAV](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-duck/src/codecs/vp6.rs) (Rust) | reads VP5 and VP6 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [vp6.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/vp6.c), [vp5.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/vp5.c) and [vp56.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/vp56.c) of FFmpeg
- [vp6.rs](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-duck/src/codecs/vp6.rs), [vp5.rs](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-duck/src/codecs/vp5.rs) and [vp56.rs](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-duck/src/codecs/vp56.rs) of NihAV

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [On2 VP3](../v/vp3-video.md) and [On2 VP7](../v/vp7-video.md), codes of the same maker
- [Flash Video (FLV)](../f/flash-video.md) and [SWF](../s/swf.md), the Flash containers
- [Sorenson Spark](../s/sorenson-spark.md), the video code of Flash before it
- [Electronic Arts film](../e/electronic-arts-film.md), [Nullsoft Streaming Video (NSV)](../n/nullsoft-video-nsv.md) and [Vividas VIV](../v/vividas-viv.md), other containers with VP6

## Technical specification

Colour is 4:2:0. A macroblock has four 8 × 8 blocks of brightness and two of colour. A frame may use the last frame and the golden frame, which is a key frame or a later frame marked for it. Most values are stored with an arithmetic code, where each yes-or-no question has a chance of its own.

### VP6 frame head

| Where | Meaning |
|---|---|
| byte 0, bit 7 | 0 = key frame |
| byte 0, bits 6–1 | quantizer |
| byte 0, bit 0 | the coefficients are in a part of their own |

In a key frame follow:

| Size | Meaning |
|---|---|
| 5 bits | version: 6, 7 or 8 |
| 2 bits | profile: 0 = simple, 3 = advanced |
| 1 bit | interlaced |
| 2 bytes | place of the coefficient part, counted from the start of the frame, high byte first. Only if the part exists or the profile is simple |
| 1 byte | rows of macroblocks that are stored |
| 1 byte | columns of macroblocks that are stored |
| 1 byte | rows to show |
| 1 byte | columns to show |

In other frames the 2-byte place follows byte 0 under the same rule. Then the arithmetic code begins. It holds, in this order: the scaling (key frames, 2 bits); or the bit that makes this frame the golden one; in the advanced profile the settings of the filters; whether the coefficients use Huffman codes; the changes to the tables of chances; and the macroblocks, row by row.

### Macroblocks

There are ten kinds: inside the picture; from the last frame without a vector, with a new one, with the nearest or the second nearest vector of the neighbours, or with four vectors; and from the golden frame without a vector, with a new one, or with the nearest or second nearest one. VP6 vectors count quarter pixels for brightness and eighths for colour.

### Transparency

A frame of `VP6A` begins with the size of the first picture in 3 bytes, high byte first. After the first picture comes a second VP6 picture. Its brightness is the transparency.

### In Flash

One byte before the frame holds the parts to cut off: the upper 4 bits for the width, the lower 4 for the height.

### VP5 frame head

All of it is in the arithmetic code: 1 bit (0 = key frame), 1 bit, 6 bits quantizer. In key frames follow a version of 13 bits, which is 5, 2 bits profile, 1 bit interlaced, then rows and columns stored and rows and columns to show with 8 bits each, and 2 bits scaling. Vectors count half pixels.

## Open questions and notes

- FFmpeg takes the four size bytes of VP6 as plain bytes. NihAV reads them through the arithmetic code, which begins four bytes earlier there. No sample was tried.
- Still to find: date of VP5

## Sources

- [VP6](https://en.wikipedia.org/wiki/VP6), Wikipedia: use in Flash Player 8 and in games
- [vp6.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/vp6.c)
- [vp5.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/vp5.c)
- [vp56.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/vp56.c)
- [vp6.rs](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-duck/src/codecs/vp6.rs)
- [vp5.rs](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-duck/src/codecs/vp5.rs)
- [vp56.rs](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-duck/src/codecs/vp56.rs)
