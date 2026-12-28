---
id: ifv-recording
name: "IFV recording"
also_known_as: ["IFV CCTV DVR"]
kinds: ["video"]
extensions: ["ifv"]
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

# IFV recording

A recording of a security camera with pictures in H.264 and, in some files, plain sound. Lists in the file tell where every picture and piece of sound is.

## How to recognise it

The 17 bytes 0x11 0xD2 0xD3 0xAB 0xBA 0xA9 0xCF 0x11 0x8E 0xE6 0x00 0xC0 0x0C 0x20 0x53 0x65 0x44 at the start.

## Versions and variants

- None known

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`ifv.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/ifv.c): reader

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched for "IFV" on 28 December 2026. FFmpeg's reader names no maker, and its bug tracker refuses automatic readers.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 17 | as above |
| 17 | 35 | unknown |
| 52 | 4 | time of the recording, seconds since 1970 |
| 56 | 36 | unknown |
| 92 | 2 | width |
| 94 | 2 | height |
| 96 | 8 | unknown |
| 104 | 4 | `H264` |
| 108 | 44 | unknown |
| 152 | 4 | samples in a second |
| 156 | 4 | `GRAW` sound is there, `PCMU` no sound |
| 160 | 68 | unknown |
| 228 | 4 | number of pictures in the first list |
| 232 | 4 | number of pieces of sound in the first list |
| 236 | 12 | unknown |
| 248 | | first list of pictures |
| 84248 | | first list of sound |

**Entry of a list:**

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | place in the file |
| 4 | 4 | size |
| 8 | 8 | unknown |
| 16 | 4 | time in milliseconds |
| 20 | 8 or 4 | unknown. 8 bytes for a picture, 4 for sound |

The pictures are pieces of a stream in H.264. The sound has 16 bits, low byte first, and one channel.

**Further lists.** After the last piece named in the lists so far more can follow: 28 unknown bytes, number of further pictures (4), number of further pieces of sound (4), 12 unknown bytes, the list of pictures and right after it the list of sound. Without sound the 4 bytes for its number belong to the unknown ones, and there is only the list of pictures.

## Open questions and notes

- This rests on one reader. PNGCrushCS has a second one, which wasn't compared.
- FFmpeg reads the first lists at fixed places. It doesn't say what lies between them.

## Sources

- Date: no source
- [`ifv.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/ifv.c)
