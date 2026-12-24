---
id: pgmyuv
name: "PGMYUV"
also_known_as: ["Portable GrayMap YUV"]
kinds: ["raster"]
extensions: ["pgmyuv"]
mime_types: []
platforms: []
developers: ["FFmpeg"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples", "documentation"]
---

# PGMYUV

A PGM file that holds a colour picture as separate brightness and colour planes. The planes are laid out side by side in one tall grey picture, so any PGM reader shows it as a grey picture with two small ones below. FFmpeg writes it to look at single video pictures without a change of colours.

## How to recognise it

It starts like a binary PGM file with `P5`; nothing in the file says that it is the colour form. Only the ending `.pgmyuv` does. The height in the header must be a multiple of 3 and the width must be even.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://github.com/FFmpeg/FFmpeg/blob/0ad0b3a1da6d7f83b9c39b65c8c375c6d9beac02/libavcodec/pnmdec.c) | reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FFmpeg's header reader](https://github.com/FFmpeg/FFmpeg/blob/0ad0b3a1da6d7f83b9c39b65c8c375c6d9beac02/libavcodec/pnm.c), [pixel reader](https://github.com/FFmpeg/FFmpeg/blob/0ad0b3a1da6d7f83b9c39b65c8c375c6d9beac02/libavcodec/pnmdec.c) and [writer](https://github.com/FFmpeg/FFmpeg/blob/0ad0b3a1da6d7f83b9c39b65c8c375c6d9beac02/libavcodec/pnmenc.c).
- [FFmpeg's list of formats](https://github.com/FFmpeg/FFmpeg/blob/0ad0b3a1da6d7f83b9c39b65c8c375c6d9beac02/doc/general_contents.texi): names it among the pictures that can be read and written.

## Samples

None recorded yet.

## Original software

- [FFmpeg](https://ffmpeg.org/), free and with source.

## Related formats

- [PBM / PGM / PPM (Netpbm)](../p/pbm-pgm-ppm.md), whose grey form it uses.
- [YUV](../y/yuv.md) and [YUV4MPEG2](../y/yuv4mpeg2.md), other ways to store such planes.

## Technical specification

**Header.** As in a binary PGM: `P5`, width, height and highest value as text, then one blank character. The width is that of the picture. The height is one and a half times that of the picture: picture height = header height × 2 / 3.

**Pixels.** 4:2:0, so the two colour planes have half the width and half the height.

1. All rows of the brightness plane Y, full width, from the top.
2. For each of the height / 2 rows of the colour planes: half a line with the row of U (Cb), then half a line with the row of V (Cr).

Every line of the file therefore has the same length, and U and V lie side by side.

**Depth.** With a highest value under 256 each value is one byte, otherwise two bytes with the high byte first. FFmpeg's reader takes a highest value under 512 as 9 bits, under 1,024 as 10 bits and above that as 16 bits. Its writer makes files of 8 and 16 bits, and refuses an odd width or height.

There is no packing.

## Open questions and notes

- The first results of one search of public code were all wrappers around FFmpeg.

## Sources

- Date: no source
- [FFmpeg's header reader](https://github.com/FFmpeg/FFmpeg/blob/0ad0b3a1da6d7f83b9c39b65c8c375c6d9beac02/libavcodec/pnm.c)
- [pixel reader](https://github.com/FFmpeg/FFmpeg/blob/0ad0b3a1da6d7f83b9c39b65c8c375c6d9beac02/libavcodec/pnmdec.c)
- [writer](https://github.com/FFmpeg/FFmpeg/blob/0ad0b3a1da6d7f83b9c39b65c8c375c6d9beac02/libavcodec/pnmenc.c)
- [FFmpeg's list of formats](https://github.com/FFmpeg/FFmpeg/blob/0ad0b3a1da6d7f83b9c39b65c8c375c6d9beac02/doc/general_contents.texi)
