---
id: advanced-professional-video
name: "Advanced Professional Video (APV)"
also_known_as: ["APV", "aPv1"]
kinds: ["video"]
extensions: ["apv"]
mime_types: []
platforms: ["any"]
developers: ["Samsung Electronics", "Academy Software Foundation"]
first_released: "<=2026"
date_basis: "sourced limit: [RFC 9924](https://www.rfc-editor.org/rfc/rfc9924.txt), February 2026"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool; library"
status: researched
needs: ["samples", "the date of the first version"]
---

# Advanced Professional Video (APV)

A video codec for recording and editing with little loss. Every picture is packed on its own. Five people from Samsung describe it in RFC 9924 of February 2026. The Academy Software Foundation keeps the reference program OpenAPV. A plain file is a chain of packed pictures, and MP4 files can hold them too.

## How to recognise it

Bytes 4 to 7 of a plain file are `aPv1`. The four bytes before them are the size of the first unit, high byte first.

## Versions and variants

| Profile number | Name | Colour | Bits |
|---|---|---|---|
| 33 | 422-10 | 4:2:2 | 10 |
| 44 | 422-12 | 4:2:2 | 10 to 12 |
| 55 | 444-10 | 4:2:2 or 4:4:4 | 10 |
| 66 | 444-12 | 4:2:2 or 4:4:4 | 10 to 12 |
| 77 | 4444-10 | up to four channels | 10 |
| 88 | 4444-12 | up to four channels | 10 to 12 |
| 99 | 400-10 | grey only | 10 |

- OpenAPV adds profiles that are not in the RFC. The numbers 43, 54, 65, 76, 87, 98 and 109 are the profiles above with free sizes of the tiles. The numbers 140 and 144 hold 16-bit pictures reduced to 12 bits.
- In MP4 files the codec is called `apv1`, and its settings are in a box `apvC`.

## What opens it

| Program | What it does |
|---|---|
| [OpenAPV](https://github.com/AcademySoftwareFoundation/openapv/blob/c1d5c27c43b38345d9caa4fab23fb77384ec5179/README.md) (C) | the reference program. It packs and unpacks |
| [FFmpeg](https://github.com/FFmpeg/FFmpeg/blob/be264a6faeff209d9492a767c0969e88e78baa40/libavformat/apvdec.c) (C) | reads the plain file and has its own decoder |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [RFC 9924](https://www.rfc-editor.org/rfc/rfc9924.txt): the full description, free
- [OpenAPV: `apv_isobmff.md`](https://github.com/AcademySoftwareFoundation/openapv/blob/c1d5c27c43b38345d9caa4fab23fb77384ec5179/readme/apv_isobmff.md): APV in MP4 files
- [OpenAPV: `apv_ext.md`](https://github.com/AcademySoftwareFoundation/openapv/blob/c1d5c27c43b38345d9caa4fab23fb77384ec5179/readme/apv_ext.md): the added profiles
- [OpenAPV: `oapv_vlc.c`](https://github.com/AcademySoftwareFoundation/openapv/blob/c1d5c27c43b38345d9caa4fab23fb77384ec5179/src/oapv_vlc.c): the reader of the reference program
- [FFmpeg: `apvdec.c`](https://github.com/FFmpeg/FFmpeg/blob/be264a6faeff209d9492a767c0969e88e78baa40/libavformat/apvdec.c): the reader of the plain file

## Samples

- RFC 9924 names test files in the folder `test/bitstream` of [OpenAPV](https://github.com/AcademySoftwareFoundation/openapv/blob/c1d5c27c43b38345d9caa4fab23fb77384ec5179/README.md). They were not opened for this page.

## Original software

- OpenAPV

## Related formats

- [QuickTime movie (MOV)](../q/quicktime-movie.md): the family of containers that MP4 belongs to
- [Apple ProRes RAW](../p/prores-raw.md): another format for recording and editing

## Technical specification

Numbers have the high byte first, and bits are read from the highest. The names are those of the RFC.

**Plain file**: units one after the other, one for each moment in time. A unit has its size (4 bytes, without these 4), the mark `aPv1`, and parts. Each part has its own size (4 bytes, without these 4) and a header of 4 bytes.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | kind: 1 main picture, 2 further picture, 25 preview, 26 depth, 27 alpha, 65 list of the pictures, 66 metadata, 67 filler |
| 1 | 2 | group number, which ties metadata to a picture |
| 3 | 1 | 0 |

**Picture**: a header, then for each tile a size (4 bytes) and its data. Bytes of the value 255 can follow as filler. The header starts with these 13 bytes.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | profile |
| 1 | 1 | level: 30 times the number of the level |
| 2 | 1 | band of the data rate, 0 to 3, in the highest 3 bits. The others are 0 |
| 3 | 3 | width |
| 6 | 3 | height |
| 9 | 1 | high half: colour, 0 grey, 2 for 4:2:2, 3 for 4:4:4, 4 for 4:4:4:4. Low half: bits of a sample minus 8 |
| 10 | 1 | milliseconds since the unit before |
| 11 | 1 | 0 |
| 12 | 1 | 0 |

After these 13 bytes the header goes on bit by bit:

1. one bit: a description of the colours follows. If set: 8 bits each for primaries, transfer curve and matrix with the numbers of ITU-T H.273, and one bit for the full range
2. one bit: tables for the quantiser follow. If set: 64 values of 8 bits for each channel, row by row. Without them all values are 16
3. width and height of a tile in blocks of 16×16, 20 bits each
4. one bit: the sizes of the tiles follow, 32 bits each
5. 8 bits with 0, and bits with 0 up to the next whole byte

**Tile**: tiles go from left to right and from top to bottom. The last ones can be smaller. A tile starts with the size of its header (2 bytes) and its number (2). Then come the size of the data for each channel (4 each), the quantiser for each channel (1 each) and a byte 0. The data of the channels follow one after the other.

**Coefficients**: a channel of a tile goes through the blocks of 16×16 row by row. In each, the 8×8 blocks go row by row. A 4:2:2 colour channel has two of them for each 16×16 block, one above the other.

A value is stored with a parameter k:

| Bits | Value |
|---|---|
| 1, then k bits | the k bits |
| 00, then k bits | 2^k + the k bits |
| 01, then z zeros and a one, then k + z bits | 2^k + 2^(k+z) + the k + z bits |

- The first coefficient of a block is stored as the difference from the block before it in the same tile and channel, starting from 0: size, then a sign bit if the size is not 0. 1 means negative. k is half of the size of the last difference, at most 5. At the start of a tile that last difference counts as 20.
- The other 63 go in the zigzag order that begins with a step to the right. A run of zeros is stored, then the size minus 1 and a sign bit. This goes on until all 63 are filled. If the run reaches the end, no size follows.
- For the run, k is a quarter of the last run, at most 2, starting from 0 in each block.
- For the size, k is a quarter of the last size, at most 4. A block starts with the first size of the block before it, and a tile with 0.

**Back to pixels**, with b bits for a sample and q the quantiser byte of the tile:

1. Multiply each coefficient by its value in the quantiser table, by 40, 45, 51, 57, 64 or 71 (for the remainder of q divided by 6), and by 2 to the power of q divided by 6 without remainder. Shift the result right by b − 2 bits with rounding and limit it to 16 bits.
2. Do the inverse cosine transform with the whole numbers 64, 89, 84, 75, 64, 50, 35 and 18, first the columns. Add 64 and shift right by 7 bits. Then the rows.
3. Shift right by 20 − b bits with rounding, add half of the value range, and limit to b bits.

The picture is then cut to its width and height.

## Open questions and notes

- FFmpeg's reader of the plain file takes the band from the highest 5 bits of its byte. The RFC and OpenAPV take 3. This changes only the number that is read.
- The RFC writes the formula of the transform with the table turned the other way than usual. Here row j of the table is taken as the wave for coefficient j. OpenAPV's transform was not compared.
- The RFC doesn't give a file ending or a MIME type.

## Sources

- [OpenAPV: `README.md`](https://github.com/AcademySoftwareFoundation/openapv/blob/c1d5c27c43b38345d9caa4fab23fb77384ec5179/README.md): the project
- [RFC 9924](https://www.rfc-editor.org/rfc/rfc9924.txt)
- [OpenAPV: `apv_isobmff.md`](https://github.com/AcademySoftwareFoundation/openapv/blob/c1d5c27c43b38345d9caa4fab23fb77384ec5179/readme/apv_isobmff.md)
- [OpenAPV: `apv_ext.md`](https://github.com/AcademySoftwareFoundation/openapv/blob/c1d5c27c43b38345d9caa4fab23fb77384ec5179/readme/apv_ext.md)
- [OpenAPV: `oapv_vlc.c`](https://github.com/AcademySoftwareFoundation/openapv/blob/c1d5c27c43b38345d9caa4fab23fb77384ec5179/src/oapv_vlc.c)
- [FFmpeg: `apvdec.c`](https://github.com/FFmpeg/FFmpeg/blob/be264a6faeff209d9492a767c0969e88e78baa40/libavformat/apvdec.c)
