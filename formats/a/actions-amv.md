---
id: actions-amv
name: "AMV"
also_known_as: ["Actions Media Video", "ALIAVI"]
kinds: ["video"]
extensions: ["amv"]
mime_types: ["video/amv"]
platforms: ["media players"]
developers: ["Actions Semiconductor"]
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

# AMV

The film file of cheap music players with a small screen. It looks like AVI but leaves out or breaks most of its fields. The pictures are JPEG without any head and tables.

## How to recognise it

`RIFF` at the start, `AMV ` at 8.

## Versions and variants

- [MTV Video](../m/mtv-video.md) is another format with the same file ending

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays, converts and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`amvenc.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/amvenc.c), [`sp5xdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/sp5xdec.c) and [`sp5x.h`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/sp5x.h): writer and reader
- PNGCrushCS, [`SPEC.md`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Amv/SPEC.md) and [`Amv.md`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Codecs/Amv.md): description

## Samples

None recorded yet.

## Original software

- [AMV Conversion Tool](https://archive.org/details/amv-conversion-tool), by Actions Semiconductor, files of 2010, for Windows; it also installs the maker's codec
- [Media Player Utilities 4.35](https://archive.org/details/andersson), the disc of an Andersson music player, for Windows
- [AMV Converter of Tanbee](https://archive.org/details/amvconverter_202403), 2009, for Windows
- [AMV Converter](https://archive.org/details/20250909_20250909_2051), for Windows

None of them was opened for this page.

## Related formats

- [MTV Video](../m/mtv-video.md)

## Technical specification

Numbers have the low byte first. The file is built like AVI: names of 4 letters with a size of 4 bytes. The sizes of `RIFF` and `LIST` can be 0.

| Part | Contents |
| --- | --- |
| `RIFF`, size, `AMV ` | start |
| `LIST`, size, `hdrl` | head |
| `amvh`, 56 | see below |
| `LIST`, size, `strl` | pictures: `strh` with 56 bytes and `strf` with 36 bytes, all 0 as FFmpeg writes them |
| `LIST`, size, `strl` | sound: `strh` with 48 bytes and `strf` with 20 bytes |
| `LIST`, size, `movi` | film |
| `AMV_END_` | end |

**`amvh`:**

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | microseconds of a picture |
| 4 | 28 | 0 |
| 32 | 4 | width |
| 36 | 4 | height |
| 40 | 4 | pictures in a second, above the line |
| 44 | 4 | the same, below the line |
| 48 | 4 | 0 |
| 52 | 1 | length: seconds |
| 53 | 1 | minutes |
| 54 | 2 | hours |

`strf` of the sound looks like the one of WAV and claims PCM with 16 bits, which isn't true. The channels are at 2 (2 bytes) and the samples in a second at 4 (4 bytes).

**Film.** `00dc` with a size is a picture and `01wb` a piece of sound. They take turns, starting with a picture. There is no list of them, and FFmpeg writes them without filling bytes. By FFmpeg players crash if two of a kind follow each other.

**Picture.** It has 0xFF 0xD8, the packed bits of a JPEG and 0xFF 0xD9. To make a JPEG of it, these parts go before the bits:

- the size from `amvh`, 8 bits, three colours: Y with 2 × 2 squares in each part, Cb and Cr with 1
- the usual code tables of the JPEG standard (annex K)
- two fixed tables of factors, in the zigzag order of JPEG

Y: 13 9 10 11 10 8 13 11 10 11 14 14 13 15 19 32 21 19 18 18 19 39 28 30 23 32 46 41 49 48 46 41 45 44 51 58 74 62 51 54 70 55 44 45 64 87 65 70 76 78 82 83 82 50 62 90 97 90 80 96 74 81 82 79

Cb and Cr: 14 14 14 19 17 19 38 21 21 38 79 53 45 53 79 79, and then 79 up to the end

The picture is upside down: the first row is the lowest one.

**Sound.** Each piece starts with the first value (2, signed), the step (1), a byte without use and the number of samples (4). Then come samples of 4 bits in IMA ADPCM, the high half of a byte first.

## Open questions and notes

- By Wikipedia there is an older form for chips by Actions and a newer one for the chip M5661 by ALi. The readers don't tell them apart.

## Sources

- Date: no source
- What it is: <https://en.wikipedia.org/wiki/AMV_video_format>
- [`amvenc.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/amvenc.c)
- [`sp5xdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/sp5xdec.c)
- [`sp5x.h`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/sp5x.h)
- [`SPEC.md`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Amv/SPEC.md)
- [`Amv.md`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Codecs/Amv.md)
