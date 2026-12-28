---
id: magic-lantern-mlv
name: "Magic Lantern video (MLV)"
also_known_as: ["MLV"]
kinds: ["video", "camera raw"]
extensions: ["mlv", "m00", "m01", "m02"]
mime_types: []
platforms: ["digital cameras"]
developers: ["Magic Lantern"]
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

# Magic Lantern video (MLV)

A format for raw video. Magic Lantern is a program by volunteers that runs on Canon cameras next to their own software. The file is a row of blocks with the raw pictures of the sensor, sound, and facts about the camera and the lens.

## How to recognise it

The letters `MLVI` at the start and `v2.0` at 8.

## Versions and variants

- Pictures plain, with 10, 12, 14 or 16 bits, or packed as JPEG without loss (LJ92)
- One file, or several with the endings `.mlv`, `.m00`, `.m01` and so on

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts it |
| [MLV App](https://github.com/ilia3101/MLV-App) | develops the raw pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`mlvdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/mlvdec.c): reader
- MLV App, [`mlv.h`](https://github.com/ilia3101/MLV-App/blob/bef76ea59d4bbb80c8bcf3a5b608abb238cf0497/src/mlv/mlv.h): all blocks as C structures
- PNGCrushCS, [notes on MLV](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Mlv/SPEC.md): description

## Samples

- [`M19-0333-cut.MLV`](https://fate-suite.ffmpeg.org/mlv/M19-0333-cut.MLV), a file for FFmpeg's own tests

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. Every block starts with its name (4) and its size with this head (4).

**`MLVI`**, the first block of each file:

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | `MLVI` |
| 4 | 4 | size, at least 52 |
| 8 | 8 | `v2.0`, filled with 0 |
| 16 | 8 | number of the recording, the same in all its files |
| 24 | 2 | number of this file |
| 26 | 2 | number of files |
| 28 | 4 | flags |
| 32 | 2 | pictures: 1 raw, 2 YUV, 3 JPEG, 4 H.264. Added: 0x20 LJ92, 0x40 differences, 0x80 LZMA. MLV App also has 0x10 for JPEG 2000 and 0x100 for the packing of [MotionCam RAW video (MCRAW)](../m/motioncam-mcraw.md) |
| 34 | 2 | sound: 1 plain. Added: 0x80 LZMA |
| 36 | 4 | number of pictures |
| 40 | 4 | number of pieces of sound |
| 44 | 4 | pictures in a second, number above the line |
| 48 | 4 | the same, number below the line |

All other blocks have the time in microseconds at offset 8 (8 bytes) and their own data from 16 on.

**`RAWI`**, what the raw pictures are like:

| Offset | Size | Meaning |
| --- | --- | --- |
| 16 | 2, 2 | width, height of the stored pictures |
| 20 | 4 | version, 1 |
| 24 | 4 | not used |
| 28 | 4 × 4 | height, width, bytes of a row and size of the picture in the camera's memory |
| 44 | 4 | bits of a pixel |
| 48 | 4, 4 | value of black, value of white |
| 56 | 40 | parts of the picture that are used, and the exposure |
| 96 | 4 | order of the colours. 0x02010100 is red, green in the first row and green, blue in the second |
| 100 | 4 | kind of light for the matrix |
| 104 | 72 | colour matrix, 9 fractions of 4 + 4 bytes |
| 176 | 4 | range of brightness |

**`VIDF`**, a picture: number (4) at 16, cut from x, y (2, 2) at 20, shift x, y (2, 2) at 24, size n of a filling (4) at 28. The picture starts at 32 + n.

**`AUDF`**, a piece of sound: number (4) at 16, size n of a filling (4) at 20. The sound starts at 24 + n. **`WAVI`** has the head of a WAV file (16 bytes) at 16.

**Other blocks:**

| Name | Meaning |
| --- | --- |
| `IDNT` | name (32), model (4) and serial number (32) of the camera |
| `LENS` | focal length, distance, aperture (2 each), two settings (1 each), flags (4), number (4), name (32), serial number (32) |
| `EXPO` | how the sensitivity was set (4), its value (4), 4, 4, exposure time in microseconds (8) |
| `WBAL` | white balance: kind, temperature, factors for red, green and blue, two shifts (4 each) |
| `RTCI` | date: second, minute, hour, day, month from 0 on, year − 1900 and others (2 each) |
| `STYL`, `INFO`, `VERS` | picture style, remark, version of the program |
| `DARK` | a picture of the dark sensor |
| `NULL` | filling |
| `RAWC` | size of the sensor, and how many of its pixels were put together or left out |
| `CURV` | table that turns the stored values into straight ones |
| `ELNS`, `DISO`, `ELVL`, `MARK`, `DEBG` | longer name of the lens, two sensitivities in turn, how the camera was tilted, marks by the user, messages |
| `XREF` | list of the pictures and the sound with their places |

**Plain pictures** have no filling at the end of a row. The bits are read as numbers of 2 bytes, low byte first, each from the highest bit to the lowest. Each pixel has one colour, in the order at 96. With LJ92 the data is a JPEG file without loss. Its width and height can differ from those of the picture (often twice the width and half the height), only the number of pixels is the same.

## Open questions and notes

- The blocks aren't always in the order of time, so a reader has to sort them.
- FFmpeg expects the order of colours 0x02010100 and only warns about others.

## Sources

- Date: no source
- [`mlvdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/mlvdec.c)
- [`mlv.h`](https://github.com/ilia3101/MLV-App/blob/bef76ea59d4bbb80c8bcf3a5b608abb238cf0497/src/mlv/mlv.h)
- [notes on MLV](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Mlv/SPEC.md)
