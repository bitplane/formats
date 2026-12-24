---
id: ms-mpeg4-video
name: "Microsoft MPEG-4 and Windows Media Video 7 and 8"
also_known_as: ["MS-MPEG4", "DivX", "-) 3", "WMV1", "WMV2", "Windows Media Video 7", "Windows Media Video 8"]
kinds: ["video"]
extensions: []
mime_types: []
platforms: ["Windows"]
developers: ["Microsoft"]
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
needs: ["dates", "a description by the maker", "samples"]
---

# Microsoft MPEG-4 and Windows Media Video 7 and 8

Five video codes of Microsoft that grew out of an early form of [MPEG-4](../m/mpeg-4-visual.md), but can't be read by its readers. Versions 1 to 3 lie in AVI and ASF files; version 3 was also spread under the name DivX ;-). WMV1 and WMV2 are the first two video codes of Windows Media.

## How to recognise it

The code of the container tells the version.

| Version | AVI and ASF code |
|---|---|
| 1 | `MPG4`, `MP41` |
| 2 | `MP42`, `DIV2` |
| 3 | `MP43`, `DIV3`, `MPG3`, `DIV4`, `DIV5`, `DIV6`, `DVX3`, `AP41`, `COL0`, `COL1` |
| WMV1 | `WMV1` |
| WMV2 | `WMV2`, `GXVE` |

Version 3 has the code `3IVD` in QuickTime and `V_MPEG4/MS/V3` in Matroska. These are the codes that FFmpeg knows. A picture of version 1 begins with 00 00 01 00.

## Versions and variants

- **Version 1:** nearly the macroblock codes of [H.263](../h/h263-video.md).
- **Version 2:** small tables of its own.
- **Version 3:** tables to choose from in each picture, and one code for each pair of vector values.
- **WMV1:** adds the rates and a choice of tables for each macroblock.
- **WMV2:** adds transforms of half blocks, finer vectors, a filter for the block edges, and another kind of key picture.

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/msmpeg4dec.c) (C) | reads all five; writes all but version 1 |
| [go-msmpeg4](https://github.com/mgvs/go-msmpeg4/blob/c20153cdddc3b72494266e02e95fdb657bbacc56/README.md) (Go, mostly AI-written) | reads them, without some parts of WMV2 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [msmpeg4dec.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/msmpeg4dec.c) and [wmv2dec.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/wmv2dec.c) of FFmpeg
- [headers.go](https://github.com/mgvs/go-msmpeg4/blob/c20153cdddc3b72494266e02e95fdb657bbacc56/headers.go), [decode_v1.go](https://github.com/mgvs/go-msmpeg4/blob/c20153cdddc3b72494266e02e95fdb657bbacc56/decode_v1.go) and [decode_wmv2.go](https://github.com/mgvs/go-msmpeg4/blob/c20153cdddc3b72494266e02e95fdb657bbacc56/decode_wmv2.go) of go-msmpeg4, which was compared with the codec of Microsoft and with FFmpeg

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [MPEG-4 Visual](../m/mpeg-4-visual.md) and [H.263](../h/h263-video.md), the base
- [VC-1 and Windows Media Video 9](../v/vc1-video.md), the follower (WMV3)
- [Windows Media Video (ASF)](../a/advanced-systems-format.md) and [Audio Video Interleave (AVI)](../a/audio-video-interleave.md), where the streams lie

## Technical specification

All fields have the highest bit first. The size of the picture comes from the container. Colour is 4:2:0. A macroblock has 16 × 16 pixels and six blocks of 8 × 8, as in H.263.

### Picture head, versions 1 to 3 and WMV1

| Bits | Meaning |
|---|---|
| 32, 5 | version 1 only: 00 00 01 00 and the number of the picture |
| 2 | 0 = whole picture (I), 1 = from the last one (P) |
| 5 | quantizer, not 0 |

An I picture goes on:

| Bits | Meaning |
|---|---|
| 5 | slices. Version 1: rows of macroblocks in a slice. Others: 17 (hex) = one slice, 18 = two, and so on |
| 17 | WMV1 only: 5 bits pictures per second, 11 bits bit rate / 1024, 1 bit for rounding in turn |
| 1 | WMV1 only, if the bit rate is over 50 × 1024: tables are chosen for each macroblock |
| 1–2, 1–2 | version 3 and WMV1: table for colour, then for brightness (0, 10 or 11). Not if they are chosen for each macroblock |
| 1 | version 3 and WMV1: table for DC values |

A P picture goes on:

| Bits | Meaning |
|---|---|
| 1 | not in version 1: skipped macroblocks are marked |
| 1 | WMV1 only, if the bit rate is over 50 × 1024: as above |
| 1–2 | version 3 and WMV1: table for the coefficients, as above |
| 1, 1 | version 3 and WMV1: tables for DC values and for vectors |

In versions 1 to 3 the 16 or 17 bits with the rates and the rounding stand at the end of the I picture, after the macroblocks. They can be missing.

### WMV2

The container holds 4 bytes of settings:

| Bits | Meaning |
|---|---|
| 5, 11 | pictures per second, bit rate / 1024 |
| 1 | finer vectors are possible |
| 1 | edge filter |
| 1 | transforms of half blocks are possible |
| 1 | the other kind of key picture is possible |
| 1 | another guess for vectors is possible |
| 1 | tables can be chosen for each macroblock |
| 3 | number of slices |

A picture begins with 1 bit (0 = I, 1 = P). In I pictures 7 bits follow whose use isn't known, then 5 bits quantizer in both kinds. P pictures have a map of the skipped macroblocks next: 2 bits say 0 = none, 1 = one bit each, 2 = by rows, 3 = by columns.

A half transform is 8 × 4 or 4 × 8. A finer vector has one more bit for a half step in x with the filter (−1, 9, 9, −1) / 16.

### Escape code

After the escape code of the coefficients, versions 2 and later have three ways: 1 = the value is larger than the table, 01 = the run is longer, 00 = written out. Version 1 has only the last one. Written out are: last (1 bit), run (6), value with sign (8). WMV1 and WMV2 choose the number of bits for run and value once in each picture.

## Open questions and notes

- In version 3 the DC value is guessed from the blocks to the left and above.
- The two readers were made by comparing pictures with those of the codec of Microsoft or of each other. No description by the maker was found.

## Sources

- Date: no source
- [DivX](https://en.wikipedia.org/wiki/DivX), Wikipedia: the name DivX ;-)
- [msmpeg4dec.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/msmpeg4dec.c)
- [wmv2dec.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/wmv2dec.c)
- [headers.go](https://github.com/mgvs/go-msmpeg4/blob/c20153cdddc3b72494266e02e95fdb657bbacc56/headers.go)
- [decode_v1.go](https://github.com/mgvs/go-msmpeg4/blob/c20153cdddc3b72494266e02e95fdb657bbacc56/decode_v1.go)
- [decode_wmv2.go](https://github.com/mgvs/go-msmpeg4/blob/c20153cdddc3b72494266e02e95fdb657bbacc56/decode_wmv2.go)
