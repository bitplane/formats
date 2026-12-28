---
id: sorenson-video-3
name: "Sorenson Video 3"
also_known_as: ["SVQ3"]
kinds: ["video"]
extensions: []
mime_types: []
platforms: ["Classic Mac OS", "macOS", "Windows"]
developers: ["Sorenson Media"]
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

# Sorenson Video 3

The video code that came with QuickTime 5.0.2. It is built on an early draft of [H.264](../h/h264-video.md).

## How to recognise it

The code in QuickTime and in AVI files is `SVQ3`. The sample description of the QuickTime file holds an atom `SEQH` with settings.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/svq3.c) (C) | reads it, also with a watermark |
| [NihAV](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-qt/src/codecs/svq3.rs) (Rust) | reads it, without watermark |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [svq3.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/svq3.c) of FFmpeg
- [svq3.rs](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-qt/src/codecs/svq3.rs) of NihAV

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [H.264 / AVC video](../h/h264-video.md), whose draft it follows
- [Sorenson Video 1](../s/sorenson-video-1.md), the older code of the same maker
- [QuickTime movie (MOV)](../q/quicktime-movie.md), where these streams lie

## Technical specification

All fields have the highest bit first. Colour is 4:2:0 with 8 bits and the full range of values. "Golomb code" stands here for the form in which the bits of the length and of the value take turns.

### Settings

After `SEQH` stands the size in 32 bits, high byte first. Then follow:

| Bits | Meaning |
|---|---|
| 3 | size of the picture, as in [Sorenson Video 1](../s/sorenson-video-1.md); 7 = width and height follow with 12 bits each |
| 1 | vectors in half pixels are used |
| 1 | vectors in thirds of a pixel are used |
| 4 | not known |
| 1 | there are no B pictures |
| 1 | not known |
| 1, 8, … | 8 more bits as long as the bit before them is 1 |
| 1 | the picture has a watermark; its data follow, and the slices are changed by it |

### Slices

| Size | Meaning |
|---|---|
| 1 | kind in the lower 5 bits and the top bit, 1 or 2. Bits 5 and 6: number n of length bytes, 1 to 3 |
| n | length, high byte first |
| … | data |

The first n − 1 bytes of the data stand at the end of the slice and must be moved to the front.

| Bits | Meaning |
|---|---|
| Golomb | 0 = P, 1 = B, 2 = I |
| 6 or more | kind 2 only: number of the first macroblock. As many bits as the number of macroblocks needs |
| 1 | kind 1 only: the slice is locked |
| 8 | number of the picture |
| 5 | quantizer |
| 1 | the quantizer can change |
| 1 | not known; one more bit with a watermark |
| 1, 2 | not known |
| 1, 8, … | 8 more bits as long as the bit before them is 1 |

### Macroblocks

Each begins with a Golomb code for its kind. In P pictures 0 = as in the last picture, 1 to 7 = with vectors, for parts from 16 × 16 down to 4 × 4; higher values are kinds without other pictures. In B pictures 0 = both vectors are derived, 1 to 3 = from the earlier, the later or both pictures. I pictures have only the kinds without other pictures: 4 × 4 blocks with a way for each, 16 × 16 pixels at once, or all from the value 128.

Vectors count thirds, halves or whole pixels, chosen for each macroblock. The difference in y comes before that in x. Coefficients are Golomb codes for run and value; the last bit is the sign. The transform has 4 × 4 values, as in H.264.

## Open questions and notes

- No reader opens slices that are locked.

## Sources

- Date: no source
- [svq3.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/svq3.c)
- [svq3.rs](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-qt/src/codecs/svq3.rs)
