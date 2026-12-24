---
id: ser-astronomy-video
name: "SER"
also_known_as: ["LUCAM-RECORDER"]
kinds: ["video", "scientific or geospatial"]
extensions: ["ser"]
mime_types: []
platforms: ["Windows", "other"]
developers: ["Grischa Hahn", "Heiko Wilkens"]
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
needs: ["date", "samples", "developer"]
---

# SER

A film without packing for photographs of the sky. It holds the raw values of a camera, notes about the instrument and the exact time of each picture. Lucam Recorder used it first.

## How to recognise it

The text `LUCAM-RECORDER` at the start.

## Versions and variants

- Version 3 added pictures with three colours

## What opens it

| Program | What it does |
|---|---|
| [Siril](https://siril.org/) | reads and writes it |
| [FFmpeg](https://ffmpeg.org/) | plays and converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`serdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/serdec.c): reader
- PNGCrushCS, [`SerVideoReader.cs`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/SerVideo/SerVideoReader.cs): reader
- FreeAstro, [SER](https://free-astro.org/index.php/SER): description

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 14 | `LUCAM-RECORDER` |
| 14 | 4 | number of the camera |
| 18 | 4 | kind of picture, see below |
| 22 | 4 | byte order of values above 8 bits, see below |
| 26 | 4 | width |
| 30 | 4 | height |
| 34 | 4 | bits of a value, 1 to 16 |
| 38 | 4 | number of pictures |
| 42 | 40 | observer |
| 82 | 40 | camera |
| 122 | 40 | telescope |
| 162 | 8 | time of the recording, local |
| 170 | 8 | time of the recording, UTC |
| 178 | | pictures |
| | 8 each | time of each picture in UTC, not always there |

| Kind | Meaning |
| --- | --- |
| 0 | grey |
| 8, 9, 10, 11 | one value per pixel behind a colour filter. The first four pixels, two in the first row and two in the second, are RG GB, GR BG, GB RG, BG GR |
| 16, 17, 18, 19 | the same with the colours cyan, yellow and magenta: CY YM, YC MY, YM CY, MY YC. FFmpeg doesn't read them |
| 100 | red, green, blue |
| 101 | blue, green, red |

Values with up to 8 bits have 1 byte, others 2. Pictures and rows follow each other without gaps.

**Byte order.** By the document of the format 1 at offset 22 stands for low byte first. The first programs did the opposite, and later ones followed them: 0 is low byte first, 1 is high byte first. FFmpeg and PNGCrushCS read it that way too.

**Times** count steps of 1/10,000,000 second since the start of the year 1.

## Open questions and notes

- The format has a document by its makers, whose own page doesn't let programs read it.

## Sources

- Date: no source
- [`serdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/serdec.c)
- [`SerVideoReader.cs`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/SerVideo/SerVideoReader.cs)
- [SER](https://free-astro.org/index.php/SER)
