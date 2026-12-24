---
id: general-exchange-format
name: "General eXchange Format (GXF)"
also_known_as: ["GXF", "SMPTE 360M"]
kinds: ["video"]
extensions: ["gxf"]
mime_types: []
platforms: ["any"]
developers: ["Grass Valley", "SMPTE"]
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
needs: ["date"]
---

# General eXchange Format (GXF)

A container of TV stations for passing on films between recorders. The pictures are in Motion JPEG, MPEG-2, DV or H.264. The standard is SMPTE 360M.

## How to recognise it

0, 0, 0, 0, 1, 0xBC at the start and 0, 0, 0, 0, 0xE1, 0xE2 at 10.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays, converts and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`gxf.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/gxf.c): reader

## Samples

- FFmpeg's sample collection, [`gxf`](https://samples.ffmpeg.org/gxf/)

## Original software

None recorded yet.

## Related formats

- [GXF (Grid eXchange File)](../g/gxf-grid-exchange-file.md) has the same ending but is something else

## Technical specification

Numbers have the high byte first where nothing else is said. The file is a row of packets:

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 5 | 0, 0, 0, 0, 1 |
| 5 | 1 | kind |
| 6 | 4 | size with this head, below 0x1000000 |
| 10 | 4 | 0 |
| 14 | 2 | 0xE1, 0xE2 |
| 16 | | data |

| Kind | Meaning |
| --- | --- |
| 0xBC | map: what is in the file. It comes first |
| 0xBF | pictures or sound |
| 0xFB | end |
| 0xFC | list for seeking |
| 0xFD | more facts (UMF) |

**Map:** 0xE0, 0xFF, size of the facts about the film (2), facts, size of the list of tracks (2), tracks. Facts are a name (1), size (1) and data: 0x40 name of the film, 0x41 first field (4), 0x42 last field (4). A track: kind + 0x80 (1), number + 0xC0 (1), size (2), facts: 0x4C name, 0x4D data (8), 0x50 pictures in a second (4), 0x51 rows, 0x52 fields in a picture (4).

Pictures in a second, from 1 on: 60, 60000/1001, 50, 30, 30000/1001, 25, 24, 24000/1001.

**Pictures and sound:** kind of the track (1), number (1), number of the field (4), more about the field (4), field in the whole programme (4), flags (1), 0 (1), data. In plain sound the four bytes about the field hold the first sample (2) and the one after the last (2) that count.

| Kind of track | Packing |
| --- | --- |
| 3, 4 | Motion JPEG |
| 7, 8, 24 | time code |
| 9, 10 | plain sound, 24 and 16 bits |
| 11, 12, 20 | MPEG-2 |
| 13 to 16, 25 | DV |
| 17 | AC-3 |
| 22, 23 | MPEG-1 |
| 26, 29 | H.264 |
| 30 | DNxHD |

**List for seeking,** low byte first: fields between two entries (4), number of entries (4), places in units of 1024 bytes (4 each).

## Open questions and notes

- The standard is SMPTE ST 360, sold by [SMPTE](https://www.smpte.org/standards). It wasn't opened for this page: the facts come from the sources below.

## Sources

- Date: no source
- [`gxf.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/gxf.c)
