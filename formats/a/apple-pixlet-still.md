---
id: apple-pixlet-still
name: "Apple Pixlet still"
also_known_as: ["Pixlet"]
kinds: ["raster"]
extensions: ["mov"]
mime_types: []
platforms: ["Mac OS X"]
developers: ["Apple"]
first_released: "2003"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Apple Pixlet still

Single frames of Pixlet, a wavelet video codec that Apple presented in 2003. It is meant for editing film: every frame is packed on its own, so any of them can be seen as a still picture. It is stored in QuickTime files, not as a file of its own.

## How to recognise it

Not a separate file type. In a QuickTime movie the codec would be named in the track's description.

## Versions and variants

FFmpeg's decoder accepts version 1 only.

## What opens it

| Program | What it does |
|---|---|
| ffmpeg | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ffmpeg: `libavcodec/pixlet.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/pixlet.c)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From FFmpeg's source. A frame starts with its length, version 1, width, height, number of wavelet levels and bit depth. The three colour planes follow, each split into bands of detail that are packed separately. FFmpeg gives pictures of up to 16 bits per part.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia: Pixlet](https://en.wikipedia.org/wiki/Pixlet) (shown at Apple's developer conference in 2003)
- [ffmpeg: `libavcodec/pixlet.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/pixlet.c)
