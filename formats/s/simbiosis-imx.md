---
id: simbiosis-imx
name: "Simbiosis IMX"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["imx"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Simbiosis Interactive"]
first_released: "<=1996"
date_basis: "sourced limit: the year of the only game that Simbiosis Interactive published"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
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

- [Fable](https://archive.org/details/FABLE1996-BRDISC) (Simbiosis Interactive, 1996), in English
- [Fable, edition for the USA](https://archive.org/details/Nova_Fable1996_USA) (1996)
- [Fable, in German](https://archive.org/details/fable-g) (1996)
- [Fable, in Italian](https://archive.org/details/fable-italian) (1996)

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Low byte first. The header has the number of frames and the frame rate. Then come blocks with a size and a type: a palette of 6-bit colours, a frame, or sound. Frames are 320x160 with 256 colours. Each command in a frame skips unchanged pixels, copies new ones, repeats one colour, or copies again from earlier new pixels. The sound is 8-bit mono at 22,050 Hz.

## Open questions and notes

- FFmpeg doesn't name the game. The description of the German copy of Fable says that it is the only game that Simbiosis Interactive published, so the films are most likely from it. No `.imx` file was seen in the lists of files, because the discs are kept as images.

## Sources

- [ffmpeg: `libavcodec/imx.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/imx.c)
- [ffmpeg: `libavformat/imx.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/imx.c)
- [Fable, in German, on archive.org](https://archive.org/details/fable-g): maker and year
