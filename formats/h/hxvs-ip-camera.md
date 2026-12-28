---
id: hxvs-ip-camera
name: "HXVS"
also_known_as: ["HXVT", "HX camera video"]
kinds: ["video"]
extensions: ["264", "265"]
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
needs: ["date", "samples", "original software", "documentation", "developer"]
---

# HXVS

A recording of a network camera with pictures in H.264 or H.265 and sound. The names of the files look like plain streams, but there is a head at every piece.

## How to recognise it

The letters `HXVS` or `HXVT` at the start, and `HXVF`, `HXAF` or `HXFI` at 16.

## Versions and variants

- `HXVS`: H.264
- `HXVT`: H.265

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`hxvs.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/hxvs.c): reader
- PNGCrushCS, [`FORMAT.md`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Hxvs/FORMAT.md): description

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched for "HXVS" on 28 December 2026. FFmpeg's reader names no maker, and its bug tracker refuses automatic readers.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. All records have a head of 16 bytes.

| Name (4) | Bytes 4–7 | Bytes 8–11 | Bytes 12–15 | After it |
| --- | --- | --- | --- | --- |
| `HXVS`, `HXVT` | width | height | unknown | nothing |
| `HXVF` | size of the data | time in milliseconds | 1: key picture | a piece of a picture |
| `HXAF` | size of the data | time in milliseconds | unknown | 4 bytes to skip, then sound |
| `HXFI` | size | length in milliseconds | unknown | list, 200,000 bytes |

- The first record is `HXVS` or `HXVT`, the last one can be `HXFI`.
- Several `HXVF` with the same time belong to one picture.
- The sound has 8000 samples in a second, one channel, 8 bits each in A-law. The 4 bytes before it count as part of the size.
- The list has 25,000 entries with the place of a `HXVF` in the file (4) and a time (4) that counts from the time of the first one in the list. A place of 0 ends it.

## Open questions and notes

- PNGCrushCS follows FFmpeg.

## Sources

- Date: no source
- [`hxvs.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/hxvs.c)
- [`FORMAT.md`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Hxvs/FORMAT.md)
