---
id: radius-studio-video
name: "Radius Studio Video (PGVV)"
also_known_as: ["PGVV", "Radius VideoVision Studio"]
kinds: ["video"]
extensions: ["mov"]
mime_types: []
platforms: ["Classic Mac OS"]
developers: ["Radius"]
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

# Radius Studio Video (PGVV)

The pictures of Radius' cards for cutting films on the Macintosh, stored in QuickTime files. They are packed much like JPEG, but with a small head of their own.

## How to recognise it

The packing `PGVV` in a QuickTime file.

## Versions and variants

- Head of version 0 with 16 bytes, versions 1 and 2 with 32 bytes

## What opens it

| Program | What it does |
|---|---|
| [NihAV](https://nihav.org/) | reads the pictures |
| [PNGCrushCS](https://github.com/Hawkynt/PNGCrushCS) | reads and writes the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- PNGCrushCS, [Radius Studio Video (PGVV)](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Codecs/RadiusStudio/FORMAT.md): description

## Samples

- FFmpeg's sample collection, [`PGVV-RadiusStudio`](https://samples.ffmpeg.org/V-codecs/PGVV-RadiusStudio/)

## Original software

- Drivers for Radius VideoVision Studio

## Related formats

- [QuickTime movie (MOV)](../q/quicktime-movie.md) is the file around it

## Technical specification

Numbers have the high byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | version 0: size of the first half picture |
| 4 | 4 | size of the second half picture, 0 if there is none |
| 8 | 2 | version: 0, 1 or 2 |
| 11 | 1 | factor q for the quality |
| 20 | 4 | version 1 and 2: size of the first half picture |

The head has 16 bytes in version 0 and 32 in the others. Then follows the first half picture. The second one starts at the size of the head + the size of the first one, filled up to a multiple of 2048. The first half has the rows 0, 2, 4, the second one 1, 3, 5. The size in the head can be larger than what is there.

**Half picture:** squares of 16 × 8 pixels, row by row. Each has four blocks of 8 × 8: brightness left, brightness right, Cb, Cr. A block is packed as in baseline JPEG, with these differences:

1. There are no marks, and no 0 byte is put behind 0xFF.
2. The Huffman tables are the standard ones of ITU-T T.81 (annex K).
3. The quantization tables are the standard ones, each value v changed to (v × q + 25) / 50, at least 1 and at most 255. Brightness uses the first table, Cb and Cr the second.
4. The first value of a block is told as the difference from the last block. Cb and Cr share **one** last value. All start at 0 in each half picture.

## Open questions and notes

- NihAV uses the table for brightness also for the colours. The description finds that Radius' own converter uses the second table there.

## Sources

- Date: no source
- [Radius Studio Video (PGVV)](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Codecs/RadiusStudio/FORMAT.md)
