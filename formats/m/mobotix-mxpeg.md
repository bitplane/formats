---
id: mobotix-mxpeg
name: "Mobotix MxPEG"
also_known_as: ["MxPEG", "MXG"]
kinds: ["video"]
extensions: ["mxg"]
mime_types: []
platforms: ["security cameras"]
developers: ["Mobotix"]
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
needs: ["date"]
---

# Mobotix MxPEG

A stream of pictures from cameras by Mobotix. The first picture is a whole JPEG. The others are JPEG too, but hold only the parts of 16 × 16 pixels that changed.

## How to recognise it

A JPEG start 0xFF 0xD8 and a comment (0xFF 0xFE) whose text starts with `MXF`.

## Versions and variants

- Whole picture, readable as JPEG
- Picture with changes, with a comment `MXM`

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Mobotix, [MxPEG frame/stream format](https://developer.mobotix.com/docs/mxpeg_frame.html), [frame header](https://developer.mobotix.com/docs/mxf.html) and [audio](https://developer.mobotix.com/docs/audio.html): official description
- FFmpeg, [`mxg.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/mxg.c) and [`mxpegdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/mxpegdec.c): reader
- PNGCrushCS, [`Mxpeg.md`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Codecs/Mxpeg.md): description

## Samples

None recorded yet.

## Original software

- [MxManagementCenter](https://www.mobotix.com/en/software-downloads) (Mobotix): the maker's page of downloads for its cameras and programs
- [Older versions](https://www.mobotix.com/en/support/download-center/software-downloads-archive): the maker's archive

None of them was opened for this page.

## Related formats

None known.

## Technical specification

The file is a row of JPEG pictures, each from 0xFF 0xD8 to 0xFF 0xD9. Between them sound can stand in blocks 0xFF 0xED. As in JPEG, the size of a block has the high byte first. All other numbers have the low byte first.

**Comment `#:M1IMG`** (0xFF 0xFE) holds lines of text with the settings of the camera. It isn't in the pictures with changes.

**Comment `MXF`** (0xFF 0xFE), counted from the text:

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | `MXF`, 0 |
| 4 | 4 | from the lowest bit: version (3 bits), second part (3), 1 for MxPEG and 0 for JPEG (2), serial number of the camera (24) |
| 8 | 8 | time in microseconds since 1970 |
| 16 | 4 | number of the picture since the camera started |
| 20 | 4 | number of the JPEG |
| 24 | 4 | number of the recording |
| 28 | 4 | time of the last event in seconds |
| 32 | 16 | place, size and zoom of the left and right sensor |
| 48 | 4 | number of events |
| 52 | 4 | time for the packing in microseconds |
| 56 | 4 | time from one picture to the next in microseconds |
| 60 | 4 | 8 unused bits, width shown (12 bits), height shown (12 bits) |

**Comment `MXM`** (0xFF 0xFE), only in pictures with changes, counted from the text:

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 3 | `MXM` |
| 3 | 1 | unknown |
| 4 | 2 | parts of 16 × 16 pixels across |
| 6 | 2 | parts from top to bottom |
| 8 | 4 | unknown |
| 12 | | a bit for each part, from the highest bit of a byte on, row by row |

The packed data (after 0xFF 0xDA) holds only the parts whose bit is 1. The others stay as they were in the last picture. A picture with changes can lack the head with the size (0xFF 0xC0) and the tables (0xFF 0xDB, 0xFF 0xC4). Then those of the pictures before count. By the maker the tables come again every 10 seconds in a live stream, and in a file only in the first picture.

**Sound** (0xFF 0xED), counted from 0xFF:

| Offset | Size | Meaning |
| --- | --- | --- |
| 2 | 2 | size of the block without 0xFF 0xED |
| 4 | 4 | length in microseconds |
| 8 | 8 | time of the first sample in microseconds since 1970 |
| 16 | | samples in A-law, 8000 in a second, one channel |

## Open questions and notes

- The maker's pages show the comment `MXM` but don't list its fields. They are from FFmpeg.

## Sources

- Date: no source
- [MxPEG frame/stream format](https://developer.mobotix.com/docs/mxpeg_frame.html)
- [frame header](https://developer.mobotix.com/docs/mxf.html)
- [audio](https://developer.mobotix.com/docs/audio.html)
- [`mxg.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/mxg.c)
- [`mxpegdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/mxpegdec.c)
- [`Mxpeg.md`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Codecs/Mxpeg.md)
