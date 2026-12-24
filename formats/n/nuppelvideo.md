---
id: nuppelvideo
name: "NuppelVideo (NUV)"
also_known_as: ["NUV", "MythTV recording"]
kinds: ["video"]
extensions: ["nuv"]
mime_types: []
platforms: ["Linux"]
developers: ["MythTV"]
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

# NuppelVideo (NUV)

A format for recordings from TV cards under Linux. The first one is by the program NuppelVideo. MythTV took it over and added more kinds of packing. The simple packing RTjpeg was made for slow computers.

## How to recognise it

The text `NuppelVideo` or `MythTVVideo` at the start, followed by 0.

## Versions and variants

- `NuppelVideo`: pictures plain, in RTjpeg, or with LZO
- `MythTVVideo`: also MPEG-4 and other packings

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts it |
| [MythTV](https://www.mythtv.org/) | a TV recorder for Linux that wrote these files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`nuv.c` of libavformat](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/nuv.c), [`nuv.c` of libavcodec](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/nuv.c) and [`rtjpeg.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/rtjpeg.c): reader
- PNGCrushCS, [notes on NUV](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Nuv/SPEC.md): description of the file

## Samples

- FFmpeg's sample collection, [`nuv`](https://samples.ffmpeg.org/nuv/)

## Original software

- NuppelVideo

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 12 | name, see above |
| 12 | 8 | version as text, filled with 0 |
| 20 | 4 | width |
| 24 | 4 | height |
| 28 | 4, 4 | wished width and height |
| 36 | 4 | `P` whole pictures, `I` interlaced |
| 40 | 8 | shape of the picture, floating point. 1 means 4:3 |
| 48 | 8 | pictures in a second, floating point |
| 56 | 4 | number of packets with pictures, 0 there are none, −1 unknown |
| 60 | 4 | the same for sound |
| 64 | 4 | the same for text |
| 68 | 4 | distance of the key pictures |
| 72 | | packets |

**Packet:**

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 1 | kind |
| 1 | 1 | packing |
| 2 | 1 | 0 for a key picture |
| 3 | 1 | flags |
| 4 | 4 | time in milliseconds |
| 8 | 4 | size of the data in the lower 24 bits |
| 12 | | data |

| Kind | Meaning |
| --- | --- |
| `V` | picture |
| `A` | sound |
| `T` | text |
| `D` | settings of the packing. With the packing `R`: tables for RTjpeg |
| `X` | more facts by MythTV, 512 bytes |
| `R` | mark for seeking: only the 12 bytes `RTjjjjjjjjjj`. The size doesn't count |
| `S`, `Q`, `K` | marks and lists for seeking |

Without `X` the sound is plain: 44,100 samples in a second, two channels, 16 bits.

**Facts by MythTV:** version (4), packing of the pictures (4 letters), packing of the sound (4 letters, `RAWA` plain or `LAME` MP3), samples in a second (4), bits of a sample (4), channels (4), and others. The packing `RJPG` is the one described below.

**Pictures** (`NUV1` and `RJPG`):

| Packing | Data |
| --- | --- |
| `0` | plain |
| `1` | RTjpeg |
| `2` | RTjpeg, packed with LZO |
| `3` | plain, packed with LZO |
| `N` | black, no data |
| `L` | the last picture again |

Plain pictures have the brightness of all pixels, then Cb and Cr with half the width and height. LZO is the form LZO1X.

In files with `RJPG` each picture has 12 more bytes at the start of its data (after LZO): 4 unknown, 12 (1), 0 (1), width (2), height (2), factor q (1), 1 byte. Then the tables are those of the JPEG standard: number × 128 / q, rounded down.

In other files the tables come from a packet `D` with the packing `R`: 64 numbers for the brightness and 64 for the colours, 4 bytes each, row by row.

**RTjpeg.** Only whole parts of 16 × 16 pixels are stored, row by row. A part has four squares of 8 × 8 for the brightness (top left, top right, bottom left, bottom right), one for Cb and one for Cr. All bits are read from the highest one on. A square:

1. Read a byte d. If it is 255, the square stays as it is in the last picture, and nothing else follows.
2. Read 6 bits: the place n of the last number that isn't 0. The numbers follow from place n down to place 1.
3. Numbers of 2 bits, signed (−2 to 1). The value −2 isn't a number but ends this step.
4. Skip to a multiple of 4 bits. Numbers of 4 bits, signed (−8 to 7). The value −8 ends this step.
5. Skip to a multiple of 8 bits. Numbers of 8 bits, signed.
6. d, without a sign, is the number for place 0.

Steps 3 to 5 stop when place 1 is done, but the skips of 4 and 5 are done all the same. The places are in the zigzag order of JPEG with rows and columns exchanged. Each number is multiplied by that of the table at the same position. After the normal transform of 8 × 8 the result is the picture. 128 is **not** added.

## Open questions and notes

- FFmpeg takes the end of the picture as it comes: the squares follow without a gap, but each one begins at a whole byte because of step 5.
- PNGCrushCS describes more about the lists for seeking.

## Sources

- Date: no source
- [`nuv.c` of libavformat](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/nuv.c)
- [`nuv.c` of libavcodec](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/nuv.c)
- [`rtjpeg.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/rtjpeg.c)
- [notes on NUV](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Nuv/SPEC.md)
