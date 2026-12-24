---
id: microsoft-rle-video
name: "Microsoft RLE video"
also_known_as: ["MRLE", "MS RLE"]
kinds: ["video"]
extensions: []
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
needs: ["samples", "date", "Microsoft's own description"]
---

# Microsoft RLE video

Frames packed with the run-length code of Windows bitmaps. Each frame can leave parts of the last one unchanged. It suits drawn pictures with few colours. The stream lies in AVI files and, with another code, in QuickTime files.

## How to recognise it

In AVI files the codec is `mrle`, or the number 1 or 2 in the place of the four letters: the numbers that a bitmap head uses for run-length coding with 8 and 4 bits. In QuickTime files it is `WRLE`. The frames have no mark.

## Versions and variants

| Bits per pixel | Colours |
|---|---|
| 4 | 16 colours from a palette |
| 8 | 256 colours from a palette |
| 1, 24 | read by FFmpeg, not by NihAV |

The [TechSmith codec](../t/techsmith-screen-codec.md) uses the same code with up to 32 bits.

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/msrle.c) (C) | reads and writes it |
| [NihAV](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-ms/src/codecs/msrle.rs) (Rust) | reads the forms with 4 and 8 bits |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [msrle.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/msrle.c) and [msrledec.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/msrledec.c) of FFmpeg
- [msrle.rs](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-ms/src/codecs/msrle.rs) of NihAV

## Samples

None recorded yet.

## Original software

Microsoft Video for Windows.

## Related formats

- [BMP](../b/bmp.md), with the same run-length code
- [Audio Video Interleave (AVI)](../a/audio-video-interleave.md), where these streams lie
- [Microsoft Video 1](../m/microsoft-video-1.md), the other early codec of Video for Windows
- [QuickTime Animation](../q/quicktime-animation.md), Apple's run-length codec

## Technical specification

### Frame

A frame begins with the bottom line. The palette comes from the container. Bytes are read in pairs:

| First byte | Second byte | Meaning |
|---|---|---|
| 1–255 | colour | as many pixels of this colour. With 4 bits the two halves of the byte take turns, the upper one first |
| 0 | 0 | end of the line |
| 0 | 1 | end of the frame |
| 0 | 2 | two more bytes: go so many pixels right and so many lines up; what is passed stays as it was in the last frame |
| 0 | 3–255 | as many pixels follow as they are, padded to an even number of bytes |

With 24 bits a colour takes three bytes, and plain pixels have no padding.

### Frames without coding

There is no sign for a frame that is not packed. FFmpeg goes by the size: it must be the height times the length of a line, padded to 4 bytes. Such a frame also starts with the bottom line.

## Open questions and notes

- For the size of a plain frame NihAV takes the width without padding.

## Sources

- Date: no source
- [msrle.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/msrle.c)
- [msrledec.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/msrledec.c)
- [msrle.rs](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-ms/src/codecs/msrle.rs)
