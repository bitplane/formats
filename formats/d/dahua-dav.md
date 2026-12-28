---
id: dahua-dav
name: "Dahua DAV"
also_known_as: ["DHAV", "DAV"]
kinds: ["video"]
extensions: ["dav"]
mime_types: []
platforms: ["security cameras"]
developers: ["Dahua Technology"]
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
needs: ["date", "samples", "documentation"]
---

# Dahua DAV

A recording by security cameras and recorders of Dahua. It is a row of records with pictures and sound, each with its own time.

## How to recognise it

`DAHUA` at the start, or `DHAV` followed by a byte 0xF0, 0xF1, 0xFC or 0xFD.

## Versions and variants

- With a head of 1024 bytes that starts with `DAHUA`
- Without it, records from the start

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`dhav.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/dhav.c): reader

## Samples

None recorded yet.

## Original software

- [SmartPSS 2.02.0](https://archive.org/details/dh_smartpss_win32_is_v2.02.0.r.171124), Dahua, November 2017, for Windows
- [SmartPSS 2.003](https://archive.org/details/dh-smartpss-win-64-en-is-v-2.003.0000004.0.-r.-201021), October 2020, for 64-bit Windows

SmartPSS is the program with which owners watch and save the pictures of their cameras.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. If the file starts with `DAHUA`, the records start at 1024.

**Record:**

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | `DHAV` |
| 4 | 1 | kind: 0xFD key picture, 0xFC other picture, 0xF0 sound, 0xF1 other data |
| 5 | 1 | second kind |
| 6 | 1 | channel |
| 7 | 1 | number of a part of the picture |
| 8 | 4 | number of the picture |
| 12 | 4 | size s of the whole record |
| 16 | 4 | date and time, see below |
| 20 | 2 | milliseconds |
| 22 | 1 | size e of the additions |
| 23 | 1 | check number |
| 24 | e | additions |
| 24 + e | s − 32 − e | data |
| s − 8 | 4 | `dhav` |
| s − 4 | 4 | size s again |

**Date and time** from the lowest bit: seconds (6 bits), minutes (6), hours (5), day (5), month (4), year since 2000 (6).

**Additions.** Each starts with a byte for its kind:

| Kind | Size | Meaning |
| --- | --- | --- |
| 0x80 | 4 | skip 1, width / 8, height / 8 |
| 0x81 | 4 | skip 1, packing of the pictures, pictures in a second |
| 0x82 | 8 | skip 3, width (2), height (2) |
| 0x83 | 4 | channels, packing of the sound, rate |
| 0x8C | 8 | skip 1, channels, packing of the sound, rate, skip 3 |
| 0x88, 0x91, 0x92, 0x93, 0x95, 0x9A, 0x9B, 0xB3 | 8 | not used by FFmpeg. 0x9B is said to be the shape of a pixel |
| 0x84, 0x85, 0x8B, 0x94, 0x96, 0xA0, 0xB2, 0xB4 | 4 | not used by FFmpeg |

- Pictures: 1 MPEG-4 Visual, 3 JPEG, 2, 4 and 8 H.264, 12 H.265.
- Sound: 7 PCM with 8 bits, 0x0A and 0x16 µ-law, 0x0C and 0x10 PCM with 16 bits, 0x0D Microsoft ADPCM, 0x0E A-law, 0x1A AAC, 0x1F MPEG Layer II, 0x21 MP3.
- Rate from 0 on: 8000, 4000, 8000, 11025, 16000, 20000, 22050, 32000, 44100, 48000, 96000, 192000, 64000.

## Open questions and notes

- This rests on one reader. PNGCrushCS has a second one, which wasn't compared.
- FFmpeg searches for the next `DHAV` if a record doesn't start where it should.

## Sources

- Date: no source
- [`dhav.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/dhav.c)
- [Wikipedia: Dahua Technology](https://en.wikipedia.org/wiki/Dahua_Technology): the maker
