---
id: msu-lossless-video
name: "MSU Lossless Video (MSUD)"
also_known_as: ["MSUD"]
kinds: ["video"]
extensions: ["avi"]
mime_types: []
platforms: ["Windows"]
developers: ["Moscow State University, Graphics and Media Lab"]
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

# MSU Lossless Video (MSUD)

A packing without loss for AVI files that aims at small files rather than speed. Pictures are guessed from the last two, and the rest is packed bit by bit with learned chances.

## How to recognise it

The packing `MSUD` in an AVI file.

## Versions and variants

The byte at 40 of the head of the bitmap: 12 colours at half the width and height, 13 the same for half pictures, 5 and 8 YUY2, 6 and 9 24 bits, 7 and 10 32 bits. Only 12 and 13 are described here.

## What opens it

| Program | What it does |
|---|---|
| [PNGCrushCS](https://github.com/Hawkynt/PNGCrushCS) | reads and writes the kinds 12 and 13 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- PNGCrushCS, [MSU Lossless Video Codec (MSUD), 0.6.0 bitstream](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Codecs/Msud.md): description, with all tables

## Samples

- FFmpeg's sample collection, [`msud`](https://samples.ffmpeg.org/V-codecs/msud/)

## Original software

- MSU Lossless Video Codec

## Related formats

- [Audio Video Interleave (AVI)](../a/audio-video-interleave.md) is the file around it
- [Huffyuv](../h/huffyuv.md) and [Lagarith](../l/lagarith.md), other codes without loss
- [MSU Screen Capture Lossless (SCLS)](../m/msu-screen-capture.md), by the same makers

## Technical specification

Whether a picture is a key picture is told only by the AVI file.

**Key picture:** a byte for the model (0 or 2), then three planes: Y (w × h), then V and U (w / 2 × h / 2 each). What is stored are differences from a guess: the first value is plain, the first row is guessed from the left, the first column from above, the others by the median of left a, above b and a + b − c (c is above on the left). All is cut to 8 bits.

**Other picture:**

1. For each square of 16 × 16 a bit (lowest first, 8 in a symbol): 1 if it is cut into four of 8 × 8.
2. For all squares the number of the reference, then for all squares x and y of the movement, as bytes with sign.
3. The differences of the three planes, without a further guess.

Bits 2 and up of the reference: 0 the last picture, 1 the one that was the last when the picture before was unpacked. Bits 0 and 1: 0 as it is, 1 half a pixel to the right, (a + b) / 2, 2 half a pixel down, 3 both, (a + b + c + d) / 4. The picture is extended by 48 pixels on all sides. The colours use half the movement, cut towards 0.

**Bits of the planes** come from a range coder with 32 bits: low = 0, range = 0xFFFFFFFF, code from the bytes 1 to 4 (the byte 0 is skipped). With the chance p (8 bits) of the bit: r = p × range / 256. If code − low < r + 1 the bit is 1: low += 1, range = r − 1, p grows to p + 1 + (255 − p) / 21. Otherwise it is 0: low += r + 1, range −= r + 1, p falls to p − p / 21 − 1. As long as range is below 2²⁴, all three move by a byte.

**Value from bits:** 1 not 0; 1 positive; 1 larger than 1; 1 larger than 2. For larger ones u = size − 2: the number k of zeros up to a 1 (at most 6, then without the 1), then the k lower bits of u, **turned over**, highest first.

Each of these bits has a large table of chances. The place in it is made from the values left, two to the left, above, above left, above right and two rows above, which are put into few classes. The limits of the classes and the start values are in the description.

**Symbols of step 1 and 2** use the same coder with two tables of 256 counts; which one depends on whether the last symbol was 0. A count grows by 32, and all are halved when the total would go over 65536.

## Open questions and notes

- The page doesn't repeat the tables for the classes, without which no reader can be written. They are in the description.

## Sources

- Date: no source
- [MSU Lossless Video Codec (MSUD), 0.6.0 bitstream](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Codecs/Msud.md)
