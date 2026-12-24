---
id: msu-screen-capture
name: "MSU Screen Capture Lossless (SCLS)"
also_known_as: ["SCLS"]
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

# MSU Screen Capture Lossless (SCLS)

A packing without loss for recordings of the screen, stored in AVI files. It looks for runs, moved windows and replaced colours.

## How to recognise it

The packing `SCLS` in an AVI file.

## Versions and variants

- 24 and 32 bits for a pixel, described here
- 16 bits for a pixel with a packing of its own

## What opens it

| Program | What it does |
|---|---|
| [PNGCrushCS](https://github.com/Hawkynt/PNGCrushCS) | reads and writes 24 and 32 bits |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- PNGCrushCS, [MSU Screen Capture Lossless Codec (SCLS) — bitstream](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Codecs/Scls/SPEC.md): description

## Samples

None recorded yet.

## Original software

- MSU Screen Capture Lossless Codec

## Related formats

- [MSU Lossless Video (MSUD)](../m/msu-lossless-video.md), by the same makers

## Technical specification

The picture has 3 bytes for a pixel (blue, green, red), rows without filling, in the order of the bitmap, mostly from the bottom up. "Above" means the row before in this order. Only the AVI file tells whether a picture is a key picture.

| Picture | First byte | Meaning |
| --- | --- | --- |
| key | 1 | plain pixels follow |
| key | 0 | the steps P0 to P3 become 1, 10, 10, 1, then as below |
| key | other | packed pixels |
| other | 0 | as the last picture |
| other | bit 1 | replaced colours. If bit 0 is also 1, squares follow |
| other | bit 0 | squares |

**Range coder.** low = 0, range = 0xFFFFFFFF, code from the 4 bytes behind the first one, which is skipped. For a table with counts f, total T and step s:

```
v = (code − low) × T / range
the symbol k is the first with f[0] + … + f[k] > v; c = the sum before k
a = c × range / T
low += a + 1
range = (c + f[k]) × range / T − (a + 1)
while range < 2²⁴: code = code × 256 + next byte; low × 256; range × 256
f[k] += s
if T + s ≤ 65536: T += s
otherwise all f = (f >> 1) + 1 and T is added up again
```

All counts start at 1, and again at each key picture.

| Table | Number | Symbols | Step |
| --- | --- | --- | --- |
| colours C0, C1, C2 | 4096 each | 256 | 400 |
| runs | 2048 | 256 | 400 |
| way of filling | 1 | 4 | P3 (1000) |
| kind of a square | 1 | 5 | P0 (10) |
| number of squares | 1 | 256 | 20 |
| limits | 1 | 256 | 1 |
| x1, y1, x2, y2 | 1 each | 16 | P1 (100) |
| movement x, y | 1 each | 16 | P2 (100) |

*Colour:* p = q = 0 at the start. For each of the three bytes: table p + q, then q = (p & 63) × 64, p = byte >> 2. A colour that is copied leaves the same p and q as if it had been read. *Run* after a colour (b, g, r): table (r >> 2) + (g >> 3) × 64. 0 means that another colour follows for the same place.

**Packed pixels:** for each place read the way of filling (in the first row and at the first pixel of the second one it is 0 without reading): 0 a new colour, 1 as above on the left, 2 as above, 3 as above on the right. Then the run.

**Replaced colours:** number n (3 bytes, high byte first), the coder starts behind them. n pairs: old colour, new colour, each with p = q = 0 at the start.

**Squares** of 16 × 16, row by row:

1. Four symbols of the table for limits: first square = s0 + 256 × s1, last one = s2 + 256 × s3.
2. From the first to the last: kind k, number n, for the next n squares. All others have the kind 0.
3. p = q = 0. For each square: kind 0 is as in the last picture. Otherwise t = k − 1. If bit 0 of t is 1, the square is first copied from the last picture and only a part of it is new: x1, y1, x2, y2, both ends counting from the corner of the square and inside. If bit 1 is 1, the part is copied from the last picture, moved by x − 8 and y − 8. If not, it is filled as above, but the way 3 takes the pixel of the last picture at the same place, and the way is 0 without reading in the first row and the first column of the picture. Runs go on in the next row of the part.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [MSU Screen Capture Lossless Codec (SCLS) — bitstream](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Codecs/Scls/SPEC.md)
