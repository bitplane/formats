---
id: indigovision-iv8
name: "IndigoVision 8000 recording (IV8)"
also_known_as: ["IV8"]
kinds: ["video"]
extensions: ["mpg"]
mime_types: []
platforms: ["Windows"]
developers: ["IndigoVision"]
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
needs: ["date", "documentation", "original software", "extension"]
---

# IndigoVision 8000 recording (IV8)

Recordings of security cameras by IndigoVision. The pictures are in MPEG-4, cut into packets like those of a network stream.

## How to recognise it

The bytes 1, 1, 3, 0xB8, 0x80, 0x60 at the start in the known files.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`iv8.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/iv8.c): reader
- PNGCrushCS, [notes on IV8](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Iv8/SPEC.md): description
- [IndigoVision's products](http://web.archive.org/web/2005/http://www.indigovision.com/products.htm), saved in 2005: describes the 8000 transmitters, which send MPEG-4, and the recording program for Windows

## Samples

- [`zzz-partial.mpg`](https://fate-suite.ffmpeg.org/iv8/zzz-partial.mpg), a file for FFmpeg's own tests

## Original software

Not found. The Internet Archive was searched for the maker's name. The maker's site, as saved in December 2005, offered its software only on request.

## Related formats

None known.

## Technical specification

Numbers have the high byte first. There is no head for the file, only packets:

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 2 | 0x0101 picture, 0x0102 unknown, is skipped |
| 2 | 2 | size of the packet without these 4 bytes |
| 4 | 2 | flags. 0x0080: last packet of the picture |
| 6 | 2 | running number |
| 8 | 4 | time in 1/90000 second |
| 12 | 4 | unknown |
| 16 | | data: size − 12 bytes |

The data of all packets up to the one with the flag make a picture in MPEG-4 Part 2 (ISO/IEC 14496-2).

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [`iv8.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/iv8.c)
- [notes on IV8](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Iv8/SPEC.md)
