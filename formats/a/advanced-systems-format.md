---
id: advanced-systems-format
name: "Windows Media Video (ASF)"
also_known_as: ["ASF", "WMV", "DVR-MS", "Advanced Streaming Format"]
kinds: ["video"]
extensions: ["asf", "wmv", "dvr-ms", "xesc"]
mime_types: ["video/x-ms-asf", "video/x-ms-wmv"]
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
needs: ["date", "samples"]
---

# Windows Media Video (ASF)

The container of Windows Media. It was made for sending film and sound over a network and has packets of the same size. The pictures are mostly in Windows Media Video 7 to 9 (VC-1) or in Microsoft's version of MPEG-4.

## How to recognise it

The 16 bytes `30 26 B2 75 8E 66 CF 11 A6 D9 00 AA 00 62 CE 6C` at the start.

## Versions and variants

- `.wmv` pictures and sound, `.wma` only sound, `.asf` any
- DVR-MS: recordings of TV by Windows XP Media Center and Windows Vista. They are ASF files with MPEG-2 pictures
- `.xesc`: recordings of the screen by Expression Encoder

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts it, also DVR-MS |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Microsoft, [Overview of the ASF Format](https://learn.microsoft.com/en-us/windows/win32/wmformat/overview-of-the-asf-format): the maker's short overview, without the layout
- FFmpeg, [`asfdec_f.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/asfdec_f.c): reader
- PNGCrushCS, [notes on DVR-MS](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Asf/DVR-MS.md): description

## Samples

None recorded yet.

## Original software

- Windows Media Encoder
- Windows XP Media Center Edition, for DVR-MS

## Related formats

- [Windows Recorded TV Show (WTV)](../w/windows-recorded-tv.md), the follower of DVR-MS
- [Microsoft MPEG-4 and Windows Media Video 7 and 8](../m/ms-mpeg4-video.md) and [VC-1 and Windows Media Video 9](../v/vc1-video.md), the usual codes of the pictures
- [MPEG-2 video](../m/mpeg-2-video.md), the code in DVR-MS files

## Technical specification

Numbers have the low byte first. The file is made of objects: a name of 16 bytes (GUID), the size with these 24 bytes (8), data. In a GUID the first three groups have the low byte first.

**Head object** (75B22630-668E-11CF-A6D9-00AA0062CE6C): number of objects in it (4), 1, 2 (1 each), then these objects:

| Object | Meaning |
| --- | --- |
| 8CABDCA1-A947-11CF-8EE4-00C00C205365 | file: number (16), size (8), date (8), number of packets (8), length and length of sending in 100 nanoseconds (8, 8), time to wait at the start in milliseconds (8), flags (4), smallest and largest packet (4, 4: the same), bits in a second (4) |
| B7DC0791-A9B7-11CF-8EE6-00C00C205365 | track, see below |
| 75B22633-668E-11CF-A6D9-00AA0062CE6C | title, author, rights, description, rating |
| D2D0A440-E307-11D2-97F0-00A0C95EA850 | more facts as pairs of name and value, also cover pictures |

**Track:** kind (16: BC19EFC0-5B4D-11CF-A8FD-00805F5C442B pictures, F8699E40-5B4D-11CF-A8FD-00805F5C442B sound), kind of the protection from errors (16), shift of the time (8), size n of the description (4), size of the protection data (4), number of the track in the lower 7 bits, bit 15 locked (2), 0 (4), description.

The description of pictures: width (4), height (4), 2 (1), size of the rest (2), then the head of a bitmap as in [Audio Video Interleave (AVI)](../a/audio-video-interleave.md) with the packing in 4 letters (`WMV1`, `WMV2`, `WMV3`, `WVC1`, `MP43`) and data for the packing.

**Data object** (75B22636-668E-11CF-A6D9-00AA0062CE6C): number of the file (16), number of packets (8), 0x0101 (2), packets, each with the size from the file object.

**Packet:** if bit 7 of the first byte is 1, its lower 4 bits are the size of data for the protection from errors, which follow (mostly 2). Then two bytes with flags. They tell how many bytes (0, 1, 2 or 4) the following fields have: size of the packet, a number, size of the filling. Then the time of sending in milliseconds (4) and the length (2). If bit 0 of the first flags is 1, a byte with the number of pieces follows (6 bits) and the size of their length field (2 bits). Then the pieces.

**Piece:** number of the track (7 bits, bit 7 key picture), number of the picture, place of this piece in it, size n of further data, further data (size of the picture (4), time of showing (4), more), and with several pieces the size of the piece. Then the data. The sizes of the fields come from the second byte of flags. If n is 1, the piece has several small pictures, each with its size in one byte.

**DVR-MS** has further data in the pieces with the true times, and pictures of a track kind of its own.

## Open questions and notes

- Microsoft has also published a full specification. It wasn't opened for this page: the layout comes from FFmpeg's reader.
- Locked files (DRM) can't be read without the key.
- DVR-MS is described here only in short. The notes of PNGCrushCS have more.

## Sources

- Date: no source
- [Overview of the ASF Format](https://learn.microsoft.com/en-us/windows/win32/wmformat/overview-of-the-asf-format)
- [`asfdec_f.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/asfdec_f.c)
- [notes on DVR-MS](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Asf/DVR-MS.md)
