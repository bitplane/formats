---
id: advanced-image-coding
name: "Advanced Image Coding (AIC)"
also_known_as: ["AIC"]
kinds: ["raster"]
extensions: ["aic"]
mime_types: []
platforms: ["Windows"]
developers: ["Erik van Bilsen"]
first_released: "<=2004"
date_basis: "sourced limit: the date of the oldest program that has it"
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

# Advanced Image Coding (AIC)

An experiment in packing photographs with loss, by Erik van Bilsen. It takes two ideas from the video standard H.264, guessing a block from its neighbours and arithmetic coding, and puts them together with the transform of JPEG.

## How to recognise it

The first three bytes are `AIC`, and the fourth is 10 for version 1.0.

## Versions and variants

Only version 1.0 is known.

## What opens it

| Program | What it does |
|---|---|
| AIC | reads and writes; the author offers program and source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Algorithm details](http://www.bilsen.com/aic/details.shtml), with pages on [colour](http://www.bilsen.com/aic/colorconversion.shtml), [prediction](http://www.bilsen.com/aic/blockprediction.shtml), [transform](http://www.bilsen.com/aic/dct.shtml) and [arithmetic coding](http://www.bilsen.com/aic/cabac.shtml): the author's explanation of the method.
- [Source code](http://www.bilsen.com/aic/source.shtml): the archive with the author's program in Delphi, from which the specification below was taken.
- One search of public code found no other reader.

## Samples

None recorded yet.

## Original software

[AIC for Windows](http://www.bilsen.com/aic/software.shtml), free, from the author.

## Related formats

- [JPEG](../j/jpeg.md)

## Technical specification

Low byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 3 | `AIC` |
| 3 | 1 | version × 10 |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | 1 | 0 grey, 1 colour |
| 9 | 1 | quality, 1 to 100 |
| 10 | | one arithmetic-coded stream |

**Order.** The picture is filled up on the right and at the bottom to a multiple of 8, by repeating the last column and row. All 8 × 8 blocks of Y come first, then all of Cb, then all of Cr, each from left to right and from top to bottom. Cb and Cr have the full size.

**Prediction.** Every block of Y has one of nine modes: 0 vertical, 1 horizontal, 2 mean, 3 diagonal down-left, 4 diagonal down-right, 5 vertical-right, 6 horizontal-down, 7 vertical-left, 8 horizontal-up. They are those of H.264, applied to 8 × 8 pixels. Cb and Cr use the mode of the Y block at the same place.

- The decoder first guesses a mode: the lower of the modes of the left and the upper block, with 2 where there is no block.
- Bit 1: the guess is right. Bit 0: three more bits follow, lowest first. If their number is the guess or higher, 1 is added.
- The mean is that of the 8 pixels above and the 8 on the left, rounded, or only of those that exist; without any it is 128.

**Coefficients.** One bit says whether the block has any. Then, for positions 0 to 62, a bit says whether the value isn't zero, and if so a second bit says whether it was the last one. If no last one was found, position 63 also has a value. The sizes follow, from the last position to the first: one bit for "more than 1", then ones up to a sum of 13, and for larger values an exp-Golomb code of order 0; then the sign, 1 for negative.

The positions go along the rows. There is no zigzag as in JPEG; the author's page says so, though some notes in the source still speak of one.

**Contexts.** The guess bit has one context, and the three mode bits share another. The bit for "has any" has one for all parts of the picture. The bits for "isn't zero" and "last one" have one per part and position. "More than 1" has five per part: number 0 once a value above 1 has come in this block, else 1 + the count of ones so far, up to 4. The ones that follow it also have five: the count of values above 1 so far, up to 4. The sign and the exp-Golomb bits are read with even odds and no context.

**Arithmetic decoder.** The one of H.264 (CABAC): 9 bits to begin with, highest bit of a byte first, range 510, 64 states and H.264's table of ranges. Each context starts from two numbers M and N: ((M × quality) div 32) + N, limited to 1 to 126. From 64 up the likely bit is 1 and the state is this value − 64; below that it is 0 and the state is 63 − value. The numbers M and N are in the source.

**From coefficients to pixels.** Factor = 5000 div quality for a quality up to 50, else 200 − 2 × quality. The step is (18 × factor + 50) ÷ 100, not rounded and at least 1. It is the same for all 64 positions and all three parts. An inverse 8 × 8 cosine transform follows, the fraction is cut off, the prediction is added and the result is limited to 0 to 255.

**Colour.** R = Y + 1.402 Cr, G = Y − 0.344 Cb − 0.714 Cr, B = Y + 1.772 Cb, with 128 taken from Cb and Cr first.

## Open questions and notes

- The source sets up the contexts for "not zero" with a wrong table name and a count that is too large. Read closely, this seems to give the first 61 positions of each part the right values, and positions 61 and 62 others: for Y and Cb the two pairs of the prediction bits, and for Cr state 0. The program packs and unpacks in the same way, so its files depend on it. This was worked out by reading only, and it rests on the tables lying next to each other in memory.

## Sources

- [Algorithm details](http://www.bilsen.com/aic/details.shtml)
- [colour](http://www.bilsen.com/aic/colorconversion.shtml)
- [prediction](http://www.bilsen.com/aic/blockprediction.shtml)
- [transform](http://www.bilsen.com/aic/dct.shtml)
- [arithmetic coding](http://www.bilsen.com/aic/cabac.shtml)
- [Source code](http://www.bilsen.com/aic/source.shtml)
