---
id: aware-motion-wavelets
name: "Aware Motion Wavelets (MWV1)"
also_known_as: ["MWV1"]
kinds: ["video"]
extensions: ["avi"]
mime_types: []
platforms: ["Windows"]
developers: ["Aware"]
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
needs: ["date", "official document"]
---

# Aware Motion Wavelets (MWV1)

An early packing of moving pictures with wavelets, stored in AVI files. Each picture stands alone.

## How to recognise it

The packing `MWV1` in an AVI file. Pictures start with four bytes 0xFF and 0xAA.

## Versions and variants

Versions 1 to 6. Versions 1 and 2 are laid out in another way.

## What opens it

| Program | What it does |
|---|---|
| [NihAV](https://nihav.org/) | reads the pictures |
| [PNGCrushCS](https://github.com/Hawkynt/PNGCrushCS) | reads and writes the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- PNGCrushCS, [Aware Motion Wavelets (MWV1)](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Codecs/MotionWavelets/SPEC.md): description

## Samples

- FFmpeg's sample collection, [`MWV1`](https://samples.ffmpeg.org/V-codecs/MWV1/)

## Original software

None recorded yet.

## Related formats

- [Audio Video Interleave (AVI)](../a/audio-video-interleave.md) is the file around it

## Technical specification

Behind the 40 bytes of the bitmap head stand 64 bytes, low byte first: size 64 (4), 7 (4), version (4), width (4), height (4). At 48 are flags (4: 0x100 grey, 2 half pictures), at 52 and 54 the numbers of steps for the brightness (2 each). Colours have one step less.

**Picture:** a row of parts. Each starts with 0xFF four times and a kind (1). Numbers have the high byte first.

| Kind | Meaning |
| --- | --- |
| 0xAA | head: size with this field (4), a middle value for each plane (2 each), a byte about half pictures, size of the picture (4, from version 5 on) |
| 0xAB | head of the second half picture |
| 0xD1 | band: method (1), for all but method 0 a step q (4), bits |
| 0xD7 | rectangle that is shown brighter than the rest |
| 0xDD | text over the picture |
| others | size with this field (4), are skipped |

**Order of the bands:** the lowest band of Y, Cb and Cr. Then for each step, from the coarsest on, the bands with detail in x, in y and in both, each for Y, Cb and Cr, as far as the plane has this step. Sizes are halved and rounded up. A band is read row by row, even rows from the left, odd ones from the right.

**Methods:** 0 all zero, 1, 5 and 9 with the first code table, 2 and 10 with the second one. Codes are read from the highest bit and stand for values, runs of zeros and larger values with extra bits. Method 5 is for the lowest bands and adds up the values.

A value v becomes v × q / 32768, times 2 for each finer step after the coarsest. Then low and high parts are put together:

```
t = 8 × H[k] + L[k − 1] − L[k + 1]
x[2k] = (8 × L[k] + t + 4) >> 3;  x[2k + 1] = (8 × L[k] − t + 4) >> 3
```

First the rows, then the columns. Colours have half the width and height.

## Open questions and notes

- The two code tables and the exact rounding aren't repeated here. They are in the source code of the two readers and in the description.

## Sources

- Date: no source
- [Aware Motion Wavelets (MWV1)](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Codecs/MotionWavelets/SPEC.md)
