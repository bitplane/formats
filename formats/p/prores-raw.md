---
id: prores-raw
name: "Apple ProRes RAW"
also_known_as: ["aprn", "aprh", "ProRes RAW HQ"]
kinds: ["video", "camera raw"]
extensions: ["mov"]
mime_types: []
platforms: ["macOS"]
developers: ["Apple"]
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
needs: ["date", "samples", "official document"]
---

# Apple ProRes RAW

Apple's packing for raw pictures of film cameras. It keeps one colour for each pixel of the sensor and is stored in QuickTime files.

## How to recognise it

The packing `aprn` (ProRes RAW) or `aprh` (HQ) in a QuickTime file, and `prrf` at 4 of each picture.

## Versions and variants

Versions 0 and 1 of the head.

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | reads the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`prores_raw.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/prores_raw.c): reader
- PNGCrushCS, [Apple ProRes RAW decoding](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Codecs/ProResRaw/SPEC.md): description

## Samples

None recorded yet.

## Original software

- Final Cut Pro

## Related formats

- [QuickTime movie (MOV)](../q/quicktime-movie.md) is the file around it
- [Apple ProRes](../p/prores-video.md), the code for finished pictures

## Technical specification

Numbers have the high byte first.

**Picture:**

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | size of the picture with this head |
| 4 | 4 | `prrf` |
| 8 | 2 | size of the head h, counted from here. The table of the tiles starts at 8 + h |
| 10 | 1 | not used |
| 11 | 1 | version, 0 or 1 |
| 12 | 4 | maker, for example `peac` for Panasonic |
| 16 | 2, 2 | width, height, both even |
| 20 | 4 × 1 | cut edges: left, right, top, bottom |
| 24 | 2 | pattern of the sensor in the lower 2 bits. 0: red, green in the first row, green, blue in the second. FFmpeg refuses others |
| 26 | 2 | range of the values. Black is 256, white is this number + 256 |
| 28 | 4, 4 | white balance: factors for red and blue (floating point) |
| 36 | 9 × 4 | matrix from the camera's colours to XYZ, row by row (floating point) |
| 72 | 4 | gain (floating point) |
| 76 | 2 | colour of the light in kelvin |
| 78 | 2 | flags: bit 0 a quantization matrix follows, bits 1 to 3 the number e (up to 4), bit 4 a curve follows |
| 80 | 64 | matrix, row by row. Without it all values are 1 |
| | 8 × 2 | curve. Without it 0, 512, 1024, 2048, 4096, 8192, 16384, 32768 |

**Tiles.** Each row of tiles is 16 pixels high. Take w = (width + 15) / 16, rounded down. As long as 2ᵉ fits into what is left of w, there is a tile of 16 × 2ᵉ pixels. Then e goes down by 1, and so on until nothing is left. In front of the tiles stands a table with the size of each (2 bytes), in the order of the rows. After the last tile there can be records of the maker.

| Offset | Size | Meaning (tile) |
| --- | --- | --- |
| 0 | 1 | the upper 5 bits are the size of this head |
| 1 | 1 | factor for the matrix |
| 2 | 3 × 2 | sizes of the first three parts. The fourth one takes the rest |

The four parts are the four pixels of each square of 2 × 2 of the sensor, in this order: left of the lower row (green), right of the upper row (green), right of the lower row (blue), left of the upper row (red). A part has B = 2ᵉ blocks of 8 × 8 values, from left to right, where e is that of the tile.

**Codes.** Bits are read from the highest one. A code is chosen by three numbers s, x and r, written here as the three hexadecimal digits sxr. q is the count of 0 bits before the first 1.

- q = 0: the 1, then r bits, which are the value.
- q up to s: the 1 after the zeros, then r bits v. The value is q × 2ʳ + v.
- q above s: take x + 2 × q − s bits together as a number (zeros included). The value is this number + (s + 1) × 2ʳ − 2ˣ.

If the next 32 bits are all 0, or no bits are left, the part ends, and values not yet read are 0.

**First values of the blocks.** The first one has the code 2BC. Its lowest bit is the sign: v / 2 if it is even, −(v + 1) / 2 if it is odd. For the others a value d is read, and the size of the difference is (d + 1) / 2, rounded down. If d is odd, the sign is the opposite of the last difference's, otherwise the same; before the first difference and after a difference of 0 the last sign counts as plus. The code for the blocks 1, 17 and so on is 064. Otherwise it is number (d + 1) / 2 of this list, with the last d and at most 12:

`010 021 032 033 033 033 044 044 044 044 044 044 076`

**The other values** come for all blocks together: the second value of each block, the third of each block and so on. Three kinds of numbers take turns: a count n of values, the values themselves, and a run of zeros z.

1. Read n. Then n times: a value a and one bit for the sign (1 is minus). The result is a + 1.
2. Read z, and leave out z + 1 values.
3. Read one more value a with its sign as in 1, and go on with 1.

It ends when all blocks are full. Each kind starts with a code of its own: 031 for a, 000 for z and 042 for n. After each a the next code for a is number a of the first list. After each z the next code for z is number z of the second list. After the a of step 3 the next code for n is number a of the third list. Numbers beyond the end of a list take its last entry.

- a: `000 211 111 111`, 3 × `222`, 3 × `122`, 8 × `233`, 2 × `133`, 22 × `244`, 52 × `355`, `166` and so on
- z: `200 100 000 000 211 211 111 111 011 011 021 021 222`, 12 × `022`, 2 × `032`, `044`
- n: `100 111 222 222 122 122 433 433`, 6 × `233`, `033`

**Order in a block** (row × 8 + column):

```
 0  8  1  9 16 24 17 25  2 10  3 11 18 26 19 27
32 40 33 34 41 48 56 49 42 35 43 50 57 58 51 59
 4 12  5  6 13 20 28 21 14  7 15 22 29 36 44 37
30 23 31 38 45 52 60 53 46 39 47 54 61 62 55 63
```

**To pixels.** Each value is multiplied by its place in the matrix and by the factor of the tile, and goes through the inverse cosine transform of 8 × 8. Its scale is such that a block with only the first value has this value everywhere; the parts of a higher frequency count × √2 in each direction. Then 32,768 is added and the result is cut to 0 to 65,535: u. The curve has 8 points c₀ to c₇, and a ninth that counts as 65,536. With i = u / 8192 rounded down and f the rest, the pixel is c(i) + (c(i + 1) − c(i)) × f / 8192, rounded.

## Open questions and notes

- Written from FFmpeg's source. The description in PNGCrushCS is itself made from that source.

## Sources

- Date: no source
- [`prores_raw.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/prores_raw.c)
- [Apple ProRes RAW decoding](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Codecs/ProResRaw/SPEC.md)
