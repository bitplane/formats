---
id: tivo-ty
name: "TiVo recording (TY)"
also_known_as: ["TY", "TY+", "TMF"]
kinds: ["video"]
extensions: ["ty", "ty+", "tmf"]
mime_types: []
platforms: ["TiVo"]
developers: ["TiVo Inc."]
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
needs: ["date", "samples", "official document"]
---

# TiVo recording (TY)

The form in which the TV recorders by TiVo keep a programme. It is a row of large pieces of the same size, each with a list of small records. The pictures are MPEG-2.

## How to recognise it

At the start of the file, or at a multiple of 131,072: the bytes 0xF5 0x46 0x7A 0xBD, then 2 and 131072 (4 bytes each, high byte first).

## Versions and variants

- Series 1 and Series 2
- Recorders of their own (SA) and those for DirecTV (DTiVo). They have different heads in the sound
- `.tmf` is a tar archive with TY files

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`ty.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/ty.c): reader
- PNGCrushCS, [notes on TY](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Ty/SPEC.md): description

## Samples

- FFmpeg's sample collection, [`TiVo`](https://samples.ffmpeg.org/TiVo/)

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

The file is cut into pieces of 131,072 bytes. A piece that starts with 0xF5467ABD holds lists of the recorder and is skipped. All others hold records:

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | number n of records: byte 0, or bytes 0 and 1 (low byte first) if the highest bit of byte 3 is 1 |
| 4 | 16 × n | heads of the records |
| 4 + 16 × n | | data of the records, in the same order |

**Head of a record.** If the highest bit of byte 0 is 0:

| Bits | Meaning |
| --- | --- |
| byte 0, byte 1, upper half of byte 2 | size of the data (20 bits, high byte first) |
| lower half of byte 2 | second kind |
| byte 3 | kind |
| bytes 8 to 15 | time, high byte first |

If it is 1, there is no data. Two bytes stand in the head itself: the first one is made of the lower half of byte 0 and the upper half of byte 1, the second one of the lower half of byte 1 and the upper half of byte 2. They are subtitles (kind 1) or notes about the programme (kind 2).

| Kind | Second kind | Data |
| --- | --- | --- |
| 0xE0 | 2 | goes on with the last record of pictures |
| 0xE0 | 6 | only a head with the time. A sign of Series 1 |
| 0xE0 | 11 | starts with such a head, then pictures. A sign of Series 2 |
| 0xE0 | 7, 8, 12 and others | pictures |
| 0xC0 | 2 | goes on with the last record of sound |
| 0xC0 | 3, 4 | sound, MPEG layer II |
| 0xC0 | 9 | sound, AC-3 |

The **heads with the time** are those of an MPEG stream (PES, ISO/IEC 13818-1). They start with 0, 0, 1 and 0xE0 or 0xC0 (0xBD for AC-3), within the first 5 bytes of the data, and have to be taken out:

| Data | Size of the head | Place of the time in it |
| --- | --- | --- |
| pictures | 16 | 9 |
| MPEG sound, Series 1 | 11 | 6 for DirecTV, 9 for others |
| MPEG sound, Series 2 | 16 | the same |
| AC-3 | 14 | 9 |

For MPEG sound, the highest bit of byte 6 of the head tells which one it is: 1 means that the time is at 9. A head can be split between two records. What is left after the heads are gone are plain streams of MPEG-2 pictures and of sound.

In records with the second kind 12 FFmpeg sets bit 3 of byte 5.

## Open questions and notes

- FFmpeg looks at the first pieces to find out which recorder it was. A piece with fewer than 5 records isn't used for that.

## Sources

- Date: no source
- [`ty.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/ty.c)
- [notes on TY](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Ty/SPEC.md)
