---
id: vc1-video
name: "VC-1 and Windows Media Video 9"
also_known_as: ["SMPTE 421", "WMV3", "WVC1", "Windows Media Video 9"]
kinds: ["video"]
extensions: ["vc1"]
mime_types: []
platforms: ["any"]
developers: ["Microsoft", "SMPTE"]
first_released: "2006"
date_basis: "sourced: [Wikipedia](https://en.wikipedia.org/wiki/VC-1), as a standard; Windows Media Video 9 is of 2003"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["the standard", "the pictures with movement", "samples"]
---

# VC-1 and Windows Media Video 9

The video code of Windows Media 9, later made a standard with the name VC-1. It is one of the codes of Blu-ray and HD DVD. The simple and main profiles are called WMV3 in files, the advanced one WVC1.

## How to recognise it

A stream of the advanced profile has units that begin with 00 00 01. The first is the sequence head, 00 00 01 0F. A stream of the other profiles has no mark; the code of the container tells it.

| Container | Code |
|---|---|
| AVI, ASF | `WMV3` (simple, main), `WVC1`, `WMVA` (advanced), `WMVP`, `WVP2` (still pictures with movement) |
| QuickTime, MP4 | `vc-1` |

These are the codes that FFmpeg knows. The ending `vc1` is for a bare stream of the advanced profile.

## Versions and variants

| Profile | Name in files |
|---|---|
| 0, simple | WMV3 |
| 1, main | WMV3 |
| 3, advanced | WVC1; can be interlaced |

`WMVP` and `WVP2` hold one or two pictures and values that move and scale them.

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/vc1dec.c) (C) | reads all profiles |
| [go-vc1](https://github.com/mgvs/go-vc1/blob/2a6137534c7285f6c704e7cd405805129c766571/README.md) (Go, mostly AI-written) | reads only I pictures of WMV3 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [RFC 4425](https://www.rfc-editor.org/rfc/rfc4425), VC-1 in network packets, free: the units and the settings
- [vc1.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/vc1.c), [vc1dec.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/vc1dec.c) and [vc1_common.h](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/vc1_common.h) of FFmpeg
- [seqheader.go](https://github.com/mgvs/go-vc1/blob/2a6137534c7285f6c704e7cd405805129c766571/seqheader.go) and [picture.go](https://github.com/mgvs/go-vc1/blob/2a6137534c7285f6c704e7cd405805129c766571/picture.go) of go-vc1

The standard itself, SMPTE 421, was not opened for this page.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Microsoft MPEG-4 and Windows Media Video 7 and 8](../m/ms-mpeg4-video.md), WMV1 and WMV2, the forerunners
- [VC-1 test stream](../v/vc1-test-stream.md), a file for single streams with their settings
- [Windows Media Video (ASF)](../a/advanced-systems-format.md), where most streams lie

## Technical specification

All fields have the highest bit first. Colour is 4:2:0. A macroblock has 16 × 16 pixels. Transforms are 8 × 8, 8 × 4, 4 × 8 or 4 × 4.

### Settings of WMV3

They stand in the container, in 4 bytes after the picture head of 40 bytes. The size of the picture is only in the container.

| Bits | Meaning |
|---|---|
| 2, 2 | profile (0 = simple, 1 = main), then 0 |
| 3, 5 | hints for picture rate and bit rate |
| 1, 1 | edge filter, then 0 |
| 1, 1 | several picture sizes, then 1 |
| 1 | fast vectors for colour |
| 1 | larger vectors |
| 2 | quantizer can change within a picture |
| 1, 1 | several transform sizes, then 0 |
| 1 | blocks overlap |
| 1 | marks to start again after an error |
| 1 | range of values can be halved |
| 3 | most B pictures in a row |
| 2 | quantizer: 0 = by a table, 1 = told in each picture, 2 = uneven steps, 3 = even steps |
| 1, 1 | pictures can be put in between, then 1 |

FFmpeg uses the first 0 after the profile as two marks, one of them for the still pictures with movement.

### Units of the advanced profile

| Mark 00 00 01 and | Unit |
|---|---|
| 0A | end of the sequence |
| 0B | slice |
| 0C | second field |
| 0D | frame |
| 0E | entry point |
| 0F | sequence head |

A byte 03 is put after two zero bytes where the data would look like a mark. In AVI and ASF files the first frame of a chunk can lack its mark.

**Sequence head**

| Bits | Meaning |
|---|---|
| 2, 3 | profile = 3, level |
| 2 | colour, 1 = 4:2:0 |
| 3, 5 | hints for picture rate and bit rate |
| 1 | hint to smooth the picture |
| 12, 12 | largest width and height, each / 2 − 1 |
| 1, 1, 1, 1 | pulldown, interlaced, frame counter, pictures can be put in between |
| 1, 1 | not used, whole frames in fields |
| 1 | facts for the display follow: width − 1 and height − 1 (14 bits each), shape of a pixel, picture rate, colour, each with a bit before it |
| 1 | facts for the buffer follow |

**Entry point:** a bit for a broken link, a bit for a closed group, then pan and scan, distances of old frames, edge filter, fast colour vectors, larger vectors (1 bit each), quantizer changes (2), several transforms (1), overlap (1), quantizer mode (2), the buffer, and a bit with 12 and 12 bits for another size.

### Picture head of WMV3

| Bits | Meaning |
|---|---|
| 1 | a picture is put in between; only if the settings allow it |
| 2 | counter |
| 1 | range halved; only if allowed |
| 1–2 | without B pictures: 0 = I, 1 = P. With them: 1 = P, 01 = I, 00 = B, with a fraction for its place in time |
| 7 | fullness of the buffer; I pictures |
| 5 | quantizer |

The rest are choices of tables and maps with one bit for each macroblock. Such a map is stored plain, in groups of two or six, or by rows and columns.

### Picture head of WVC1

It begins with the kind of scan if the stream can be interlaced: 0 = whole picture, 10 = lines of both fields mixed, 11 = two fields. Then the kind: 0 = P, 10 = B, 110 = I, 1110 = B without other pictures, 1111 = nothing changes. For two fields 3 bits tell the kinds of both.

## Open questions and notes

- The values for still pictures with movement weren't studied.

## Sources

- [RFC 4425](https://www.rfc-editor.org/rfc/rfc4425)
- [vc1.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/vc1.c)
- [vc1dec.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/vc1dec.c)
- [vc1_common.h](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/vc1_common.h)
- [seqheader.go](https://github.com/mgvs/go-vc1/blob/2a6137534c7285f6c704e7cd405805129c766571/seqheader.go)
- [picture.go](https://github.com/mgvs/go-vc1/blob/2a6137534c7285f6c704e7cd405805129c766571/picture.go)
