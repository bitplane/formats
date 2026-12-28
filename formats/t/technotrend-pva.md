---
id: technotrend-pva
name: "TechnoTrend PVA"
also_known_as: ["PVA"]
kinds: ["video"]
extensions: ["pva"]
mime_types: []
platforms: ["Windows"]
developers: ["TechnoTrend"]
first_released: "<=2006"
date_basis: "sourced limit: the oldest disc of the maker's software that was found"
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

# TechnoTrend PVA

A recording of digital television by the software of TechnoTrend's receiver cards. It is a row of packets with pictures in MPEG-2 and sound in MPEG Layer II.

## How to recognise it

The letters `AV` at the start, byte 2 is 1 or 2, byte 4 is 0x55, and the highest 3 bits of byte 5 are 0.

## Versions and variants

- None known

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`pva.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/pva.c): reader

## Samples

None recorded yet.

## Original software

- [TechnoTrend 2.19e](https://archive.org/details/tt-219e), 12 January 2006, Windows: drivers and manual
- [TechnoTrend 2.19h](https://archive.org/details/2.19h), 8 September 2006, Windows: drivers and the program for television
- [TechnoTrend Software 22/08](https://archive.org/details/tt-software-2208), 5 March 2008, Windows: with TT-MediaCenter and TT-Viewer

## Related formats

None known.

## Technical specification

There is no head. The file is a row of packets. Numbers have the high byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 2 | `AV` |
| 2 | 1 | 1 picture, 2 sound |
| 3 | 1 | counter |
| 4 | 1 | 0x55 |
| 5 | 1 | flags. 0x10: a time is there |
| 6 | 2 | size of the data, at most 6136 |
| 8 | | data |

- **Picture:** with flag 0x10 the data starts with a time (4) in 1/90000 second, which counts as part of the size. The rest is a piece of a stream of MPEG-2 video (ISO/IEC 13818-2). Packets don't have to start where a picture starts.
- **Sound:** the data is a piece of a stream of PES packets of ISO/IEC 13818-1, which have their own head and time. A new PES packet always starts at the start of a PVA packet. The sound is MPEG Layer II.

## Open questions and notes

- This rests on one reader. PNGCrushCS has a second one, which wasn't compared.

## Sources

- Date: [TechnoTrend 2.19e](https://archive.org/details/tt-219e), 12 January 2006
- [`pva.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/pva.c)
