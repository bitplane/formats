---
id: simbiosis-imx
name: "Simbiosis IMX"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["imx"]
mime_types: []
platforms: []
developers: []
first_released: "?2003"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# Simbiosis IMX

Video with sound, which FFmpeg describes as coming from Simbiosis games. The game or its maker was not found.

## How to recognise it

Files start with `IMAX`. The bytes at 10 are `02 01`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| ffmpeg | reads picture and sound; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

The layout comes from FFmpeg's source: the [file reader](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/imx.c) and the [picture decoder](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/imx.c).

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Low byte first. The header has the number of frames and the frame rate. Then come blocks with a size and a type: a palette of 6-bit colours, a frame, or sound. Frames are 320x160 with 256 colours. Each command in a frame skips unchanged pixels, copies new ones, repeats one colour, or copies again from earlier new pixels. The sound is 8-bit mono at 22,050 Hz.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [ffmpeg: `libavcodec/imx.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/imx.c)
- [ffmpeg: `libavformat/imx.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/imx.c)
