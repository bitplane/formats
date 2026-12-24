---
id: vc1-test-stream
name: "VC-1 test stream"
also_known_as: ["RCV"]
kinds: ["video"]
extensions: ["rcv"]
mime_types: []
platforms: ["Windows", "other"]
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
needs: ["date", "samples", "developer"]
---

# VC-1 test stream

A simple file around pictures in the simple and main profile of VC-1 (Windows Media Video 9). The test films of the standard use it.

## How to recognise it

Byte 3 is 0xC5, and the number 12 stands after the settings, height and width.

## Versions and variants

- None known

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays, converts and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`vc1test.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/vc1test.c): reader
- The pictures are described in the standard SMPTE ST 421

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [VC-1 and Windows Media Video 9](../v/vc1-video.md), the code of the pictures

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 3 | number of pictures |
| 3 | 1 | 0xC5 |
| 4 | 4 | size s of the settings, usually 4 |
| 8 | s | settings of the packing (`STRUCT_C` of the standard) |
| 8 + s | 4 | height |
| 12 + s | 4 | width |
| 16 + s | 4 | 12 |
| 20 + s | 8 | not read |
| 28 + s | 4 | pictures in a second. 0xFFFFFFFF: each picture has a time |
| 32 + s | | pictures |

**Picture:** size of the data (3), flags (1, 0x80 marks a key picture), time in milliseconds (4), data.

## Open questions and notes

- This rests on one reader. PNGCrushCS has a second one, which wasn't compared.

## Sources

- Date: no source
- [`vc1test.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/vc1test.c)
