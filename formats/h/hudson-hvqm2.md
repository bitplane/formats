---
id: hudson-hvqm2
name: "Hudson HVQM2"
also_known_as: ["HVQM", "HVQM2"]
kinds: ["video"]
extensions: ["hvqm"]
mime_types: []
platforms: ["Nintendo 64"]
developers: ["Hudson Soft"]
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

# Hudson HVQM2

A format for films in games of the Nintendo 64. A tool for Windows by Hudson made the files from AVI. Pictures consist of squares of 4 × 4 pixels, built from an average and small patterns, as in the later [Hudson HVQM4 (H4M)](../h/hudson-hvqm4.md).

## How to recognise it

The text `HVQM2 1.0` at the start, filled with 0 to 16 bytes.

## Versions and variants

- With colours halved in both directions (called 4:1:1 by the maker) or only across (4:2:2)

## What opens it

| Program | What it does |
|---|---|
| [ffmpeg-hvqm2](https://github.com/theogbob/ffmpeg-hvqm2) | reader and writer to be built into FFmpeg |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ffmpeg-hvqm2, [`spec.md`](https://github.com/theogbob/ffmpeg-hvqm2/blob/9299a920c3c3f8933d2f49178c6a8bb8d72ac096/spec.md): text of the maker's manual for the tool, with the layout of the file
- ffmpeg-hvqm2, [`hvqm2dec.c`](https://github.com/theogbob/ffmpeg-hvqm2/blob/9299a920c3c3f8933d2f49178c6a8bb8d72ac096/ffmpeg/libavcodec/hvqm2dec.c) and [`hvqmdec.c`](https://github.com/theogbob/ffmpeg-hvqm2/blob/9299a920c3c3f8933d2f49178c6a8bb8d72ac096/ffmpeg/libavformat/hvqmdec.c): reader

## Samples

None recorded yet.

## Original software

- `hvqm2enc` by Hudson, for Windows 95

## Related formats

None known.

## Technical specification

Numbers have the high byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 16 | name |
| 16 | 4 | size of the file |
| 20 | 2, 2 | width, height, multiples of 8 |
| 24 | 1 | colours across: 2 (half the width) |
| 25 | 1 | colours down: 2 half the height, 1 the same |
| 26 | 1 | way up of the pattern field: 8 for 70 × 38, others 38 × 70 |
| 27 | 1 | shift a |
| 28 | 4 | number of pictures |
| 32 | 4 | microseconds for a picture |
| 36 | 4 | size of the largest picture |
| 40 | 4 | number of packets the player must keep |
| 44 | 1 | sound: 0 plain, 1 ADPCM |
| 45 | 1 | channels, 1 |
| 46 | 1 | bits of a sample, 4 |
| 47 | 1 | setting of the sound |
| 48 | 4 | number of pieces of sound |
| 52 | 4 | samples in a second |
| 56 | 4 | size of the largest piece of sound |
| 60 | | pieces |

**Piece:** 0 sound or 1 picture (2), kind (2), size of the data (4, a multiple of 4), data. Kinds of picture: 0 whole, 1 from the last one, 2 the last one again.

**Picture.** 13 places (4 each), counted from the start of the data:

| Number | Stream |
| --- | --- |
| 0, 1 | kinds of the squares: Y, colours |
| 2, 3 | runs of zeros for them |
| 4, 5, 6 | factors: Y, U, V |
| 7, 8, 9 | plain bytes: Y, U, V |
| 10, 11, 12 | averages: Y, U, V |

At 52 follow three more places in whole pictures, runs of zeros for the averages, then x and y (2, 2) of the pattern field. In other pictures there are two: movement, and kinds of the parts.

A stream is its size (4) and its bytes, bits from the highest one. The streams 0, 2, 4, 10 and the movement start with a Huffman tree as in [Hudson HVQM4 (H4M)](../h/hudson-hvqm4.md). Averages have a sign and are shifted to the left by a. Values are added up as long as the value is the lowest or highest one (−128 or 127, shifted). Factors have a sign and count 8 times. Zeros are packed as there.

**Whole pictures.** The kinds are read first for all squares of Y, then for the colours (U in the lower 4 bits, V in the upper ones). The averages of Y, U and V each have their own streams. In the first row the guess is the average on the left, starting with 0. In the others it is that of the square above for the first one, then (left + above) / 2, rounded down.

The pattern field is a part of the averages of Y, not divided. It is only filled if the picture has at least as many squares as the field in both directions.

| Kind | Square |
| --- | --- |
| 0 | soft, with the same formula as in HVQM4. A square around it only counts if it is of the kind 0 too, otherwise the own average is taken |
| 8 | 16 plain bytes |
| others | average with this many patterns |

A **pattern** has 2 plain bytes: step across (bit 0) and down (bit 1), each 1 or 2, x (bits 2 to 7) and y (8 to 12), small addition e (13 to 15). If the field is higher than wide, x has bits 2 to 6 and y bits 7 to 12. From the 16 values their average (rounded) is taken away. With the largest distance s from 0, q = 4096 / s rounded down, or 0. Read a factor f. Each pixel gets (value × (f + e) × q + 512) >> 10 added to the average. f isn't carried on to the next pattern.

**Pictures from the last one.** For each part of 8 × 8 pixels, row by row, from the stream of the kinds of the parts:

- 0: copy from the last picture. Read two values from the movement, across and then down. They are added to the last movement, each in 8 bits with sign. It counts in whole pixels, and the place is held inside the picture. It starts at 0 for a picture and goes on over all parts.
- 1, 1: soft. One average each for Y, U and V, and all squares have the kind 0.
- 1, 0: kinds and averages for the squares, Y in the order top left, top right, bottom left, bottom right, then the colours.

The averages here have no zeros and no guess from above. Each is added to the last one, starting with 0 for the picture. After this the new squares are built as above. Around a soft square, copied parts give the own average.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [`spec.md`](https://github.com/theogbob/ffmpeg-hvqm2/blob/9299a920c3c3f8933d2f49178c6a8bb8d72ac096/spec.md)
- [`hvqm2dec.c`](https://github.com/theogbob/ffmpeg-hvqm2/blob/9299a920c3c3f8933d2f49178c6a8bb8d72ac096/ffmpeg/libavcodec/hvqm2dec.c)
- [`hvqmdec.c`](https://github.com/theogbob/ffmpeg-hvqm2/blob/9299a920c3c3f8933d2f49178c6a8bb8d72ac096/ffmpeg/libavformat/hvqmdec.c)
