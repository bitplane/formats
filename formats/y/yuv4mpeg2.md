---
id: yuv4mpeg2
name: "YUV4MPEG2"
also_known_as: ["Y4M"]
kinds: ["video"]
extensions: ["y4m"]
mime_types: ["video/x-yuv4mpeg"]
platforms: ["Linux", "other"]
developers: ["| unknown"]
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
needs: ["date", "developer", "samples"]
---

# YUV4MPEG2

A film without packing: a line of text, and then every picture as plain brightness and colour values after another short line of text. Programs pass films to each other in this form.

## How to recognise it

The text `YUV4MPEG2` at the start.

## Versions and variants

- None known

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays, converts and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`yuv4mpegdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/yuv4mpegdec.c): reader

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

The file starts with a line of text that ends with byte 0x0A. After `YUV4MPEG2` come entries, each after a space. The first letter tells what an entry is:

| Letter | Meaning |
| --- | --- |
| `W` | width in digits, always there |
| `H` | height in digits, always there |
| `F` | pictures in a second as two numbers, such as `F30000:1001`. `0:0` is unknown |
| `I` | half pictures: `p` none, `t` upper rows first, `b` lower rows first, `m` mixed, `?` unknown |
| `A` | shape of a pixel, width to height, such as `A1:1`. `0:0` is unknown |
| `C` | kind of picture, see below |
| `X` | additions of single programs, such as `XCOLORRANGE=FULL` or `XCOLORRANGE=LIMITED` |

FFmpeg takes 25 pictures in a second if nothing is given, and 4:2:0 without `C`.

**Pictures.** Each has a line that starts with `FRAME`, may have entries too, and ends with 0x0A. Then come the values of brightness (Y) row by row from the top, then all of Cb, then all of Cr, without anything between them.

| `C` | Cb and Cr |
| --- | --- |
| `420`, `420jpeg`, `420mpeg2`, `420paldv` | half width and half height. The four differ in where a colour value lies: in the middle, in the middle, left, top left |
| `411` | a quarter of the width, full height |
| `422` | half width, full height |
| `444` | full size |
| `444alpha` | full size, and after Cr a fourth part for how opaque a pixel is |
| `mono` | none, only Y |

Half sizes are rounded up. For more than 8 bits `p` and the number of bits follow, as in `420p10`, or the number alone for `mono`, as in `mono16`. FFmpeg knows 9, 10, 12, 14 and 16 bits (`mono` without 14). Each value then has 2 bytes, low byte first.

An older way to give the kind is an entry like `XYSCSS=420JPEG`. FFmpeg uses it if there is no `C`.

## Open questions and notes

- This rests on one reader. PNGCrushCS has a second one, which wasn't compared.

## Sources

- Date: no source
- [`yuv4mpegdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/yuv4mpegdec.c)
