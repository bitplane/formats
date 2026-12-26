---
id: microsoft-video-1
name: "Microsoft Video 1"
also_known_as: ["CRAM", "MSVC"]
kinds: ["video"]
extensions: []
mime_types: []
platforms: ["Windows"]
developers: ["Media Vision", "Microsoft"]
first_released: "1992"
date_basis: "sourced: [Wikipedia](https://en.wikipedia.org/wiki/Microsoft_Video_1), with Video for Windows 1.0"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "specification"]
---

# Microsoft Video 1

One of the first video codecs of Video for Windows, made from MotiVE of Media Vision. Each block of 4 × 4 pixels has one, two or eight colours, or stays as it was. The stream has no file form of its own and lies in AVI files.

## How to recognise it

In AVI files the codec is named by the code `MSVC`, `msvc`, `CRAM`, `cram`, `WHAM` or `wham`. The frames themselves have no mark.

## Versions and variants

| Bits per pixel | Colours |
|---|---|
| 8 | numbers into a palette of 256 colours |
| 16 | 5 bits each for red, green and blue |

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/msvideo1.c) (C) | reads and writes it; the writer makes 16-bit streams |
| [NihAV](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-ms/src/codecs/msvideo1.rs) (Rust) | reads both forms |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [msvideo1.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/msvideo1.c) of FFmpeg
- [msvideo1.rs](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-ms/src/codecs/msvideo1.rs) of NihAV

## Samples

None recorded yet.

## Original software

Microsoft Video for Windows.

## Related formats

- [Audio Video Interleave (AVI)](../a/audio-video-interleave.md), where these streams lie
- [Microsoft RLE video](../m/microsoft-rle-video.md), the other early codec of Video for Windows
- [Apple Video (RPZA)](../a/apple-video-rpza.md), Apple's codec with a similar plan
- [Cinepak](../c/cinepak.md), a later codec of the time

## Technical specification

### Order

A frame is a row of codes for blocks of 4 × 4 pixels. The first block is at the lower left; the blocks go to the right and then up. Inside a block the first pixel is also the lower left one. All 16-bit numbers have the low byte first.

### Codes

Each code starts with two bytes, here a and b.

| Byte b | Meaning |
|---|---|
| 0x00–0x7F | the block has two colours (or eight in the 16-bit form); a and b are a mask |
| 0x84–0x87 | leave (b − 0x84) × 256 + a blocks as they were, this one included |
| 0x80–0x83, 0x88–0x8F | 8-bit form: the whole block has colour a (see the notes) |
| 0x90–0xFF | 8-bit form: eight colours; a and b are a mask |
| all others from 0x80 | 16-bit form: the whole block has one colour, the lower 15 bits of the code |

**Mask:** 16 bits, a holds the first eight. The lowest bit belongs to the first pixel. A set bit takes the first colour of a pair, a clear bit the second.

**Two colours:** the two colours follow the code, one byte each in the 8-bit form and two bytes each in the 16-bit form.

**Eight colours:** each quarter of 2 × 2 pixels has its own pair. The pairs come in the order lower left, lower right, upper left, upper right. In the 16-bit form the top bit of the first colour says that eight colours follow and not two.

**16-bit colour:** 5 bits blue (lowest), 5 bits green, 5 bits red, and the top bit as above.

Two zero bytes may stand at the end of a frame.

## Open questions and notes

- **The readers differ** in the 8-bit form. FFmpeg takes 0x88–0x8F as one colour, NihAV as eight colours.
- FFmpeg counts only whole blocks of 4 pixels in the width; NihAV rounds up.
- Still to find: what the codes 0x88 to 0x8F mean in the 8-bit form

## Sources

- [msvideo1.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/msvideo1.c)
- [msvideo1.rs](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-ms/src/codecs/msvideo1.rs)
