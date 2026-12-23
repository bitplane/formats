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

From ffmpeg's source. Each part has a number and a length, 4 bytes each, with the low byte first. Part 100 has the width, the height and the kind of pixels; part 102 has the name `cintel_craw`; part 103 has the pixels. Parts 105 and 106 say if the picture is mirrored, 107 has the speed of the film, and 119 the lengths of four tiles for a packed picture. Pixels have 10, 12 or 16 bits, one colour each, in the pattern of the sensor. The tiles of a packed picture are JPEG pictures.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia: Cintel](https://en.wikipedia.org/wiki/Cintel) (Blackmagic Design bought Cintel's assets on 24 July 2012)
- [ffmpeg: `libavcodec/cri.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/cri.c)
