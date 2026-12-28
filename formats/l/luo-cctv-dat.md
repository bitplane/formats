---
id: luo-cctv-dat
name: "CCTV DAT by LUO"
also_known_as: ["Video CCTV DAT"]
kinds: ["video"]
extensions: ["dat"]
mime_types: []
platforms: ["security cameras"]
developers: []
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
needs: ["date", "original software", "documentation", "developer", "platform"]
---

# CCTV DAT by LUO

A recording of several security cameras in one file, with pictures in H.264.

## How to recognise it

`luo ` at 0, ` oulliu ` at 8188, a number other than 0 at 8196 and ` uil` at 8316.

## Versions and variants

- None known

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`luodatdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/luodatdec.c): reader
- PNGCrushCS, [`SPEC.md`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/LuoDat/SPEC.md): description

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched on 28 December 2026 for the name and for players of security recordings, which gave only the player of another maker, Swann. The reader names no maker or camera.

## Related formats

None known.

## Technical specification

Records follow each other from offset 8192 on. Numbers have the low byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | `liu ` |
| 4 | 4 | number of the camera |
| 8 | 4 | width |
| 12 | 4 | height |
| 16 | 4 | pictures in a second |
| 20 | 16 | unknown |
| 36 | 4 | 1: key picture |
| 40 | 4 | unknown |
| 44 | 4 | a number given by the recorder |
| 48 | 4 | unknown |
| 52 | 8 | time, counted in pictures |
| 60 | 4 | size of the picture. 0 ends the file |
| 64 | 60 | unknown |
| 124 | 4 | ` uil` |
| 128 | | picture, a piece of a stream in H.264 |

## Open questions and notes

- PNGCrushCS follows FFmpeg, and checked the layout against one public recording.

## Sources

- Date: no source
- [`luodatdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/luodatdec.c)
- [`SPEC.md`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/LuoDat/SPEC.md)
