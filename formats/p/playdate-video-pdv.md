---
id: playdate-video-pdv
name: "Playdate video (PDV)"
also_known_as: ["PDV"]
kinds: ["video", "animation"]
extensions: ["pdv"]
mime_types: []
platforms: ["Playdate"]
developers: ["Panic"]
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

# Playdate video (PDV)

The video format of the Playdate, a small game machine with a screen in black and white. Each pixel has one bit. The file has no sound.

## How to recognise it

The text `Playdate VID` and four bytes 0.

## Versions and variants

- None known

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays, converts and writes it. Pictures of kind 3 aren't handled |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Playdate reverse engineering: `pdv.md`](https://github.com/cranksters/playdate-reverse-engineering/blob/main/formats/pdv.md): description of the file
- FFmpeg, [`pdvdec.c` of libavformat](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/pdvdec.c) and [`pdvdec.c` of libavcodec](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/pdvdec.c): reader
- PNGCrushCS, [notes on PDV](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Pdv/SPEC.md): description with the pictures of kind 3

## Samples

None recorded yet.

## Original software

- Playdate SDK, by Panic

## Related formats

- [Playdate compiled image](../p/playdate-compiled-image.md) and [Playdate font (PFT, FNT)](../p/playdate-font.md): other files of the same machine

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 16 | `Playdate VID`, four times 0 |
| 16 | 2 | number n of pictures |
| 18 | 2 | 0 |
| 20 | 4 | pictures in a second, floating point |
| 24 | 2 | width |
| 26 | 2 | height |
| 28 | 4 × (n + 1) | list |
| | | pictures |

An entry of the list has the kind in its lowest 2 bits and the place in the other 30, counted from the end of the list. The entry after the last picture marks the end, so the size of a picture is the difference to the next place.

| Kind | Data |
| --- | --- |
| 0 | end |
| 1 | whole picture |
| 2 | the picture is joined with the last one by XOR |
| 3 | both: size of the first part (2), whole picture, then a second part. The second part gives the picture before this one by XOR |

Each part is packed with zlib. Unpacked it has the rows from top to bottom, each with a whole number of bytes. The highest bit is the left pixel. 0 is black and 1 white.

## Open questions and notes

- The part of kind 3 for playing backwards is known only from the descriptions. FFmpeg treats the picture like kind 1 and doesn't skip the size.

## Sources

- Date: no source
- [Playdate reverse engineering: `pdv.md`](https://github.com/cranksters/playdate-reverse-engineering/blob/main/formats/pdv.md)
- [`pdvdec.c` of libavformat](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/pdvdec.c)
- [`pdvdec.c` of libavcodec](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/pdvdec.c)
- [notes on PDV](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Pdv/SPEC.md)
