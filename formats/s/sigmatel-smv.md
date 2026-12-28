---
id: sigmatel-smv
name: "SigmaTel Motion Video"
also_known_as: ["SMV"]
kinds: ["video"]
extensions: ["smv"]
mime_types: []
platforms: ["media players"]
developers: ["SigmaTel"]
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
needs: ["date", "original software", "documentation"]
---

# SigmaTel Motion Video

A film file for music players with chips by SigmaTel. It is a WAV sound file with the pictures added at its end. Many pictures lie one below the other in a single JPEG.

## How to recognise it

A WAV file (`RIFF`, `WAVE`) with the text `SMV002000` after its sound.

## Versions and variants

- None known besides version 0200

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`wavdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/wavdec.c) and [`mjpegdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/mjpegdec.c): reader
- PNGCrushCS, [`SPEC.md`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Smv/SPEC.md): description
- [User guide of the Sylvania SMPK2066](https://archive.org/details/manualsonline-id-abda25fa-0924-8fb4-614e-091a1571d569) and [manual of the TrekStor i.Beat pink](https://archive.org/details/central-manuals-player_trekstor_i-beat_pink_v1-10_all.pdf): how the owner of a player makes the films

## Samples

None recorded yet.

## Original software

The converter came with the players; the manuals call it "SigmaTel Motion" and `video2smv.exe`. It was not found at archive.org under these names, nor among the files that the web archive has of sigmatel.com.

## Related formats

None known.

## Technical specification

The file starts as a WAV file with `fmt ` and `data`. Where the next part of the WAV file would start, this head stands. Its numbers have 3 bytes, low byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 9 | `SMV002000`: name and version 0200 |
| 9 | 3 | width |
| 12 | 3 | height |
| 15 | 3 | size n of the head in units of 3 bytes |
| 18 | 3 | unknown |
| 21 | 3 | size b of a block |
| 24 | 3 | pictures in a second |
| 27 | 3 | number of pictures |
| 30 | 3 | unknown |
| 33 | 3 | unknown |
| 36 | 3 | pictures p in one JPEG |

The first block is at 3 × n + 3 from the start of this head. Every block has b bytes: the size of the JPEG (3), the JPEG and filling.

The JPEG holds p pictures from top to bottom, the earliest one first. A picture is as wide as the JPEG, and as high as the JPEG divided by p.

## Open questions and notes

- By PNGCrushCS, which looked at five public films, the height in the head is often smaller than that of a stored picture and tells the part to show. The number of pictures is not reliable.

## Sources

- Date: no source
- [`wavdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/wavdec.c)
- [`mjpegdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/mjpegdec.c)
- [`SPEC.md`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Smv/SPEC.md)
