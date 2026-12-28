---
id: karl-morton-video
name: "Karl Morton's Video Codec"
also_known_as: ["KMVC"]
kinds: ["video"]
extensions: ["avi"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Karl Morton"]
first_released: "<=1995"
date_basis: "sourced limit: the year of the game Worms"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Karl Morton's Video Codec

A packing for films with 256 colours, up to 320 × 200 pixels. It is found in AVI files. A picture is cut into squares that are split further where it is needed.

## How to recognise it

An AVI file with the packing `KMVC`.

## Versions and variants

- Methods 3 and 4. Older ones (1 and 2) are named in the notes of PNGCrushCS, but not read by FFmpeg

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`kmvc.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/kmvc.c): reader
- PNGCrushCS, [notes on KMVC](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Codecs/Kmvc.md): description
- [MultimediaWiki: KMVC](https://wiki.multimedia.cx/index.php/KMVC): description, names games by Team17

## Samples

- [samples.mplayerhq.hu, `V-codecs/KMVC`](https://samples.mplayerhq.hu/V-codecs/KMVC/): AVI files from Worms, such as `AIRSTRKE.AVI` and `UZI.AVI`

## Original software

- [Worms](https://archive.org/details/worms_team17), Team17, 1995, for DOS; image of the CD, in English
- [Worms: Reinforcements](https://archive.org/details/msdos_Worms_-_Reinforcements_1995), Team17, 1995, for DOS

MultimediaWiki names Worms for the format. None of them was opened for this page.

## Related formats

None known.

## Technical specification

**Head of the film** in the AVI file, after the 40 bytes for a bitmap: number of colours n in a palette packet at 10 (2 bytes, low byte first). If there are 1036 bytes, a palette of 256 colours follows at 12, 4 bytes each: blue, green, red, one more. Without this n is 127 and the palette is grey.

**Packet:**

1. A byte: bit 7 whole picture, bit 6 palette, bits 0 to 3 method.
2. If bit 6 is 1: n colours (red, green, blue) from colour 1 on.
3. Size of the squares: 8. The value 127 stands for a change of colours.
4. The picture.

| Method | Meaning |
| --- | --- |
| 0, 1 | the last picture stays |
| 3 | whole picture |
| 4 | picture with parts of the last one |

*Change of colours:* the second byte of the packet is 127. After 2 more bytes come 127 colours of 4 bytes (red, green, blue, one unused). They start at colour 0, 1, 128 or 129, which is bits 7 and 0 of the first byte taken as a number.

**Picture.** All squares of 8 × 8 pixels, row by row. Bits and bytes stand in one stream: a byte with 8 bits is read at the start, and the next one **as soon as the 8th bit is used**, before any other byte is read. Bits go from the highest one. The bytes in the table come from the same stream.

| Bits | Method 3, square of 8 × 8 | Method 4, square of 8 × 8 |
| --- | --- | --- |
| 0 | one colour: a byte | see next two rows |
| 0, 0 | – | one colour: a byte |
| 0, 1 | – | same place in the last picture |
| 1 | four squares of 4 × 4 | four squares of 4 × 4 |

| Bits | Square of 4 × 4 or 2 × 2 |
| --- | --- |
| 0, 0 | one colour: a byte |
| 0, 1 | copy: a byte v |
| 1 | 4 × 4: four squares of 2 × 2. 2 × 2: four bytes, one for each pixel |

Parts come in the order top left, top right, bottom left, bottom right.

*Copy.* Method 3: from the picture that is being built, v & 15 pixels to the left and v >> 4 rows up, pixel by pixel. Method 4: from the last picture, moved by (v & 15) − 8 across and (v >> 4) − 8 down.

Places are counted on a field of 320 × 200 pixels, whatever the size of the film, so a copy can run over the edge into the next row.

## Open questions and notes

- FFmpeg refuses squares of 16 × 16, which the notes of PNGCrushCS describe as possible.

## Sources

- Date: [MultimediaWiki: KMVC](https://wiki.multimedia.cx/index.php/KMVC) names Worms, which is [dated 1995](https://archive.org/details/worms_team17)
- [`kmvc.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/kmvc.c)
- [notes on KMVC](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Codecs/Kmvc.md)
