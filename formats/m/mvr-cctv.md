---
id: mvr-cctv
name: "MVR CCTV"
also_known_as: ["MVR"]
kinds: ["video"]
extensions: ["mvr"]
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
needs: ["date", "samples", "original software", "documentation", "developer", "platform"]
---

# MVR CCTV

A recording of a security camera with pictures in H.264, and a list of pieces that can be started from.

## How to recognise it

The number 4 at offset 0, width and height from 1 to 8192, and at 52 the number at 56 times 8.

## Versions and variants

- None known

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`mvrdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/mvrdec.c): reader

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched on 28 December 2026 for the name. The reader names no maker or camera, so there was no other place to look.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | 4 |
| 4 | 4 | width |
| 8 | 4 | height |
| 12 | 28 | unknown |
| 40 | 8 | time of the recording, milliseconds since 1970 |
| 48 | 4 | length in milliseconds |
| 52 | 4 | size of the list in bytes |
| 56 | 4 | entries the list has room for |
| 60 | 4 | entries in use |
| 64 | 448 | unknown |
| 512 | | list, then the pieces |

**Entry of the list:** time in milliseconds (4) and place of the piece in the file (4). A piece reaches to the next one, and the last one to the end of the file. It has 16 unknown bytes and then H.264 with everything that is needed to start there.

## Open questions and notes

- This rests on one reader. PNGCrushCS has a second one, which wasn't compared.

## Sources

- Date: no source
- [`mvrdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/mvrdec.c)
