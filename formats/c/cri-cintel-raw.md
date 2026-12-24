---
id: cri-cintel-raw
name: "CRI (Cintel raw)"
also_known_as: ["Cintel RAW"]
kinds: ["camera raw"]
extensions: ["cri"]
mime_types: []
platforms: []
developers: ["Blackmagic Design"]
first_released: "~2014"
date_basis: "estimate, with a sourced limit of >=2012"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "versions"]
---

# CRI (Cintel raw)

Unprocessed pictures from the Cintel film scanner by Blackmagic Design, one file for each frame of film.

## How to recognise it

A file is a row of numbered parts. The first part that ffmpeg expects has the number 1 and holds `DVCC`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| ffmpeg | decodes the picture: Cintel raw film scans |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ffmpeg: `libavcodec/cri.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/cri.c), the best open description that was found

## Samples

- [Blackmagic Design: Cintel](https://www.blackmagicdesign.com/products/cintel) has raw sample clips to download; which format they use was not checked

## Original software

None recorded yet.

## Related formats

- [DNG](../d/dng.md) and [CinemaDNG](../c/cinemadng.md): other formats for unprocessed film
- [Lossless JPEG](../l/lossless-jpeg.md): may be used for the packed kind

## Technical specification

From ffmpeg's source. Each part has a number and a length, 4 bytes each, with the low byte first. The length doesn't count these 8 bytes. Part 100 has the width, the height, the kind of pixels and the number 1, 4 bytes each; part 102 has the name `cintel_craw` if the picture is packed; part 103 has the pixels. Parts 105 and 106 say if the picture is mirrored, 107 has the speed of the film, and 119 the lengths of four tiles for a packed picture, 8 bytes each.

Pixels have one colour each, in the pattern of the sensor:

| Kind | First two rows of the pattern |
| --- | --- |
| 76, 88 | BG, GR |
| 77, 89 | GB, RG |
| 78, 90 | RG, GB |
| 45, 79, 91 | GR, BG |

- **76 to 79** have 12 bits and **88 to 91** have 16, with the highest bit first and no space between rows.
- **45** is called 10 bits, but ffmpeg takes 9 pixels of 12 bits from every 16 bytes. These are four numbers of 4 bytes, low byte first. Each has three fields of 10 bits, beginning at bits 0, 10 and 20, of which the lowest 9 bits are used. The twelve pieces, lowest first, make 108 bits: 9 pixels, each with its lowest bits first.
- **A packed picture** has four tiles one after the other, each a JPEG picture with one 16-bit value per pixel, half as wide and half as high as the whole. A tile is a strip of the full height and a quarter of the width, from left to right. Each of its rows holds two rows of the strip: the left half is the upper one, the right half the one below.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia: Cintel](https://en.wikipedia.org/wiki/Cintel) (Blackmagic Design bought Cintel's assets on 24 July 2012)
- [ffmpeg: `libavcodec/cri.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/cri.c)
