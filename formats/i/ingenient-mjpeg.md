---
id: ingenient-mjpeg
name: "Ingenient MJPEG"
also_known_as: ["Ingenient CGI"]
kinds: ["video"]
extensions: ["cgi"]
mime_types: []
platforms: ["security cameras"]
developers: ["Ingenient Technologies"]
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
needs: ["date", "samples", "original software", "documentation"]
---

# Ingenient MJPEG

A stream of pictures in JPEG from network cameras, each with a small head that tells its size and the time.

## How to recognise it

The letters `MJPG` at the start and 0xFF 0xD8 at offset 48.

## Versions and variants

- None known

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`ingenientdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/ingenientdec.c): reader
- PNGCrushCS, [`SPEC.md`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Ingenient/SPEC.md): description

## Samples

None recorded yet.

## Original software

Not found: archive.org was searched for software by Ingenient. In the web archive, the maker's site ingenient.com has only pages about the products and no program.

## Related formats

- [Motion JPEG](../m/mjpeg-video.md), the code of the pictures

## Technical specification

The file is a row of heads with a picture after each. Numbers have the low byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | `MJPG` |
| 4 | 4 | size s of the picture |
| 8 | 2 | width |
| 10 | 2 | height |
| 12 | 4 | 0 |
| 16 | 4 | a second size, perhaps with filling |
| 20 | 2 | unknown |
| 22 | 2 | unknown, perhaps a data rate |
| 24 | 2 | unknown, perhaps a data rate |
| 26 | 19 | date and time as text, `YYYY-MM-DD HH:MM:SS` |
| 45 | 3 | 0 |
| 48 | s | the picture, a whole JPEG file |

## Open questions and notes

- The guesses about the unknown fields are from PNGCrushCS, which follows FFmpeg and an older description that couldn't be reached.

## Sources

- Date: no source
- [`ingenientdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/ingenientdec.c)
- [`SPEC.md`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Ingenient/SPEC.md)
- Maker: [home page of Ingenient Technologies](https://web.archive.org/web/20061231222923/http://www.ingenient.com:80/), copy of 2006
