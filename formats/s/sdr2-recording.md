---
id: sdr2-recording
name: "SDR2 recording"
also_known_as: ["SDR2"]
kinds: ["video"]
extensions: ["sdr2"]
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

# SDR2 recording

A recording with pictures in H.264 and plain sound.

## How to recognise it

The bytes `SRA` and 1 at the start.

## Versions and variants

- None known

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`sdr2.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/sdr2.c): reader
- PNGCrushCS, [`SPEC.md`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Sdr2/SPEC.md): description

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched for "SDR2" together with video recorders and surveillance cameras, without a result. FFmpeg's reader doesn't name a maker, so no maker's site could be looked at.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | `SRA`, 1 |
| 4 | 16 | unknown |
| 20 | 4 | ticks of the clock in a second |
| 24 | 4 | width |
| 28 | 4 | height |
| 32 | 136 | unknown |
| 168 | | records |

**Record:**

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | flags. 0x1000: key picture |
| 4 | 4 | unknown |
| 8 | 4 | size of the record, these 52 bytes included. 52 or less ends the file |
| 12 | 6 | unknown |
| 18 | 4 | 0 sound, else a picture |
| 22 | 30 | unknown |
| 52 | | data |

The sound has 8000 samples of 16 bits in a second, low byte first, one channel. The pictures are in H.264.

The file lacks the general settings of H.264 (SPS and PPS) at its start. FFmpeg puts these 24 bytes, written in base 16, before the data of the first record: 00 00 00 01 67 42 00 1E A6 80 B0 7E 40 00 00 00 01 68 CE 38 80 00 00 00.

## Open questions and notes

- PNGCrushCS follows FFmpeg.

## Sources

- Date: no source
- [`sdr2.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/sdr2.c)
- [`SPEC.md`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Sdr2/SPEC.md)
