---
id: windows-recorded-tv
name: "Windows Recorded TV Show (WTV)"
also_known_as: ["WTV"]
kinds: ["video"]
extensions: ["wtv"]
mime_types: []
platforms: ["Windows"]
developers: ["Microsoft"]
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
needs: ["date", "documentation"]
---

# Windows Recorded TV Show (WTV)

Recordings of TV by Windows Media Center in Windows Vista and Windows 7. The file is a small file system of its own with several files in it. One of them holds the pictures and the sound.

## How to recognise it

The 16 bytes `B7 D8 00 20 37 49 DA 11 A6 4E 00 07 E9 5E AD 8D` at the start.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays, converts and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`wtvdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/wtvdec.c): reader
- PNGCrushCS, [notes on WTV](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Wtv/): description

## Samples

- FFmpeg's sample collection, [`wtv`](https://samples.ffmpeg.org/wtv/)
- [`video.wtv`](https://github.com/spacedriveapp/test-files/blob/1efe55ae57b8c57598499d55b5aab0428678dde1/files/video/video.wtv), in a collection of test files

## Original software

- [Windows Media Center TV Pack 2008](https://archive.org/details/kb-950754), Microsoft, for Windows Vista, 32 and 64 bits
- [Windows 7 Ultimate SP1](https://archive.org/details/Win7UltSP1CHT), 2011, Chinese, disc images

## Related formats

- [Windows Media Video (ASF)](../a/advanced-systems-format.md), for the older DVR-MS

## Technical specification

Numbers have the low byte first. The size of the directory is at 0x30 (4), its sector at 0x38 (4). A sector has 4096 bytes.

**Entry of the directory:**

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 16 | 9174B792-7059-4470-88DF-063B82CC213D |
| 16 | 2 | size of the entry |
| 24 | 8 | size of the file in the lower 48 bits. If bit 63 is 1, its blocks have 4096 bytes, otherwise 262,144 |
| 32 | 4 | length n of the name in letters |
| 40 | 2 × n | name, 2 bytes for a letter |
| 40 + 2 × n | 4 | first sector |
| 44 + 2 × n | 4 | depth |

Bytes 18 to 23 and 36 to 39 aren't used by the readers. Depth 0: the sector holds the data. Depth 1: it holds a list of up to 1024 sectors (4 bytes each), where the blocks of the file start. Depth 2: a list of such lists. The number of a sector always counts in 4096 bytes.

The file **`timeline`** has the film. It is a row of pieces, each starting at a multiple of 8: kind (16, a GUID), size with these 32 bytes (4), number of the track in the lower 15 bits (4), running number (8), data.

| Kind | Data |
| --- | --- |
| 2313A4ED-BF2D-454F-AD8A-D95BA7F91FEE | description of a track: 28 bytes, then kind (16), second kind (16), 12 bytes, kind of the format (16), its size (4), format |
| C2D2C3A2-9A7E-11DA-8BF7-0007E95EAD8D | change of a track: 12 bytes, then the same |
| 1BE6055B-A997-4349-8817-1A655A298A97 | time of the next data at 8 (8, in 100 nanoseconds, −1 none) |
| C2D2C395-9A7E-11DA-8BF7-0007E95EAD8D | data: pictures (mostly MPEG-2, also H.264) or sound |

Other files in it hold the title and more facts (`table.0.entries.legacy_attrib`) and lists for seeking.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [`wtvdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/wtvdec.c)
- [notes on WTV](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Wtv/)
