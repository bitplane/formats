---
id: cri-sofdec2-usm
name: "CRI Sofdec2 USM"
also_known_as: ["USM", "Sofdec2", "CRI Movie", "Scaleform video"]
kinds: ["video"]
extensions: ["usm"]
mime_types: []
platforms: ["PlayStation 3", "Xbox 360", "Wii", "Windows"]
developers: ["CRI Middleware"]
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
needs: ["date", "samples", "original software", "documentation"]
---

# CRI Sofdec2 USM

A film file that many games since about the time of the PlayStation 3 use. It is a chain of chunks with pictures, several tracks of sound and subtitles. Tables with names and values describe them.

## How to recognise it

The letters `CRID` at the start and `@UTF` in the first chunk.

## Versions and variants

- With pictures in MPEG-1, H.264 or VP9
- Mixed with a number that the game holds (encrypted)

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts files that aren't mixed |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`usmdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/usmdec.c): reader
- dexvert, [`criwareSofdec2Movie.txt`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2avi/criwareSofdec2Movie/criwareSofdec2Movie.txt): description, with a reader beside it whose file says it was written by an AI program
- PNGCrushCS, [`SPEC.md`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Usm/SPEC.md): description

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for the maker and its programs. Only development kits that are not public came up, and tools of others for the older Sofdec. The [site of the maker](https://www.criware.com/en/) presents the product; no free program was seen there. Old kits for the older Sofdec are on the page of the [MPEG program stream](../m/mpeg-program-stream.md).

## Related formats

None known.

## Technical specification

Numbers have the high byte first.

**Chunk:**

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | `CRID` list, `@SFV` pictures, `@SFA` sound, `@SBT` subtitles, `@ALP` pictures with how opaque the film is, `@CUE` marks |
| 4 | 4 | size b without these 8 bytes |
| 8 | 1 | 0 |
| 9 | 1 | start h of the data, counted from offset 8, usually 24 |
| 10 | 2 | filling bytes at the end p |
| 12 | 1 | channel, counted for each name |
| 13 | 2 | 0 |
| 15 | 1 | kind of data |
| 16 | 4 | time |
| 20 | 4 | units of the time in a second |
| 24 | 8 | 0 |

The data starts at 8 + h and has b − h − p bytes. The next chunk is at 8 + b.

| Kind | Data |
| --- | --- |
| 0 | a piece of the packed stream |
| 1 | table that describes the streams |
| 2 | text such as `#HEADER END`, `#METADATA END` or `#CONTENTS END`, filled with `=` |
| 3 | table with places to start from |

**Table:**

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | `@UTF` |
| 4 | 4 | size without these 8 bytes |
| 8 | 4 | place of the rows |
| 12 | 4 | place of the texts |
| 16 | 4 | place of the data blocks |
| 20 | 4 | name of the table, in the texts |
| 24 | 2 | number of columns |
| 26 | 2 | bytes of a row |
| 28 | 4 | number of rows |
| 32 | | columns |

The places count from offset 8 of the table. A column has a byte and the place of its name in the texts (4). The upper half of the byte tells where the value is: 1 there is none, 3 it follows here and is the same for all rows, 5 it is in each row. The lower half is the kind of value: 0 to 7 are whole numbers with 1, 1, 2, 2, 4, 4, 8 and 8 bytes, the odd ones signed, 8 and 9 are floating point with 4 and 8 bytes, 10 is a text (4), 11 is a block with place and size (4 + 4). Texts end with 0.

The first chunk has the table `CRIUSF_DIR_STREAM` with a row for the file and one for each stream (`filename`, `filesize`, `stmid`, `chno`, …). The table `VIDEO_HDRINFO` has `width`, `height`, `total_frames`, `framerate_n`, `framerate_d`, `mpeg_codec` and others.

`mpeg_codec` is 1 for MPEG-1 (PNGCrushCS: also for MPEG-2), 5 for H.264 and 9 for VP9. In the table for sound `audio_codec` is 2 for ADX and 4 for HCA, beside `sampling_rate`, `num_channels` and `total_samples`. MPEG-1 can have an addition by Sofdec: the first number of a square then has 11 bits.

## Open questions and notes

- The tables aren't in a fixed order, so a reader has to look for the names.
- FFmpeg and the descriptions of dexvert and PNGCrushCS agree on the chunks and tables. `@CUE` is only in PNGCrushCS.

## Sources

- Date: no source
- [`usmdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/usmdec.c)
- [`criwareSofdec2Movie.txt`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2avi/criwareSofdec2Movie/criwareSofdec2Movie.txt)
- [`SPEC.md`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Usm/SPEC.md)
