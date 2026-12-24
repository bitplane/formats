---
id: avs-video
name: "AVS video (AVS1, AVS2, AVS3)"
also_known_as: ["AVS", "AVS+", "CAVS", "AVS2", "AVS3", "GB/T 20090.2", "IEEE 1857"]
kinds: ["video"]
extensions: ["avs", "cavs", "avs2", "avs3"]
mime_types: []
platforms: ["any"]
developers: ["Audio Video coding Standard Workgroup of China"]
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

# AVS video (AVS1, AVS2, AVS3)

The Chinese standards for packing moving pictures, used for TV in China. There are three generations, about at the level of H.264, H.265 and H.266. Bare files have the same start marks in all of them.

## How to recognise it

0, 0, 1, 0xB0 at the start. The next byte tells the profile.

## Versions and variants

- AVS1 part 2 (GB/T 20090.2): profile 0x20 (Jizhun), and AVS+ (GY/T 257.1) for TV: 0x48
- AVS2 (GB/T 33475.2, IEEE 1857.4): profiles 0x12 (one picture), 0x20 and 0x22 (10 bits), 0x30 and 0x32
- AVS3 (IEEE 1857.10): profiles 0x20 and 0x22
- [AVS X image](../a/avs-x-image.md) holds still pictures

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts AVS1 and AVS+; AVS2 and AVS3 with the libraries davs2 and uavs3d |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`cavsdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/cavsdec.c): reader for AVS1 and AVS+
- FFmpeg, [`avs2.h`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/avs2.h) and [`avs3.h`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/avs3.h): marks and profiles of the later ones
- PNGCrushCS, [Chinese AVS video](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Codecs/Cavs/SPEC.md): description of AVS1 and AVS+

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Everything starts with 0, 0, 1 and a byte. Bits are read from the highest one.

| Byte | Meaning |
| --- | --- |
| 0x00 to 0xAF | slice. In AVS1 this is the row of the first square |
| 0xB0 | head of the sequence |
| 0xB1 | end of the sequence |
| 0xB2 | other data |
| 0xB3 | key picture |
| 0xB5 | extension |
| 0xB6 | picture that builds on others |
| 0xB7 | cut in the film |

So that no mark comes up in the data by chance, two bits `10` are put in where 0, 0 and a byte below 4 would stand: the byte 2 after 0, 0 loses its lower two bits when it is read.

**Head of the sequence in AVS1,** in bits: profile (8), level (8), whole pictures (1), width (14), height (14), colours (2: 1 4:2:0), bits (3: 1 8 bits), shape (4), pictures in a second (4), speed, lower part (18), 1 (1), upper part (12), no pictures in another order (1), and more.

**How AVS1 pictures are packed,** in short: squares of 16 × 16 with blocks of 8 × 8 only. They are guessed from neighbours in five ways, or from two stored pictures with movement in 1/4 pixel. The rest goes through a transform of 8 × 8 in whole numbers, then through 19 code tables that change with the last value, or in AVS+ through an arithmetic coder.

## Open questions and notes

- Jizhun files of 2006 have 0 for the colours and the bits. They are read as 4:2:0 with 8 bits.
- The standards named above weren't opened for this page: the facts come from the sources below.
- AVS2 and AVS3 aren't described beyond their marks.

## Sources

- Date: no source
- [`cavsdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/cavsdec.c)
- [`avs2.h`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/avs2.h)
- [`avs3.h`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/avs3.h)
- [Chinese AVS video](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Codecs/Cavs/SPEC.md)
