---
id: cocomax-3-picture
name: "CoCo Max III picture"
also_known_as: ["CM3", "CoCoMax 3"]
kinds: ["raster"]
extensions: ["cm3"]
mime_types: []
platforms: ["TRS-80 Color Computer"]
developers: ["Colorware"]
first_released: "<=1987"
date_basis: "sourced limit: CoCo Max III is advertised in The Rainbow, September 1987"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# CoCo Max III picture

Packed pictures in 16 colours from CoCo Max III, a paint program by Colorware for the Color Computer 3. The files can also hold colour cycling, animation settings and the fill patterns of the program.

## How to recognise it

Extension `.cm3`. There is no signature. Bit 7 of the first byte gives the height and bit 0 tells whether patterns follow. The next 16 bytes are colours from 0 to 63.

## Versions and variants

Bit 7 of the first byte clear: 320x192, one page. Bit 7 set: 320x384, two pages.

## What opens it

| Program | What it does |
|---|---|
| [coco-tools](https://github.com/jamieleecho/coco-tools/blob/19a7c0c5144fa7abcbad5597e19a7f2ad5572e8b/coco/cm3toppm.py) | converts to PPM, with source; some later commits in its repository are marked as written with an AI assistant |
| [CoCo Image Viewer](https://github.com/jamieleecho/coco-image-viewer/blob/e1e15399921f4b5d4a0f47c288878ecc94c211fe/coco_image_formats/cm3_format.py) | shows and converts to PNG; part of its code was written with an AI assistant |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [cm3toppm.py](https://github.com/jamieleecho/coco-tools/blob/19a7c0c5144fa7abcbad5597e19a7f2ad5572e8b/coco/cm3toppm.py) by Mathieu Bouchard and Jamie Cho, a converter
- [CoCo picture formats](https://github.com/jamieleecho/coco-image-viewer/blob/e1e15399921f4b5d4a0f47c288878ecc94c211fe/documentation/COCO-PICS-FORMATS.md), notes of the CoCo Image Viewer, partly written with an AI assistant
- [Displaying Picture Files, part 3](https://archive.org/stream/rainbowmagazine-1990-12/The_Rainbow_Magazine_12_1990_djvu.txt) by Tim Kientzle in The Rainbow, December 1990: describes the packing, not the header
- [Color Computer 1/2/3 Hardware Programming](https://www.lomont.org/software/misc/coco/Lomont_CoCoHardware.pdf), Chris Lomont: the palette registers and screen modes of the Color Computer 3, not the file

## Samples

None recorded yet.

## Original software

CoCo Max III by Colorware, written by Dave Stampe. It needs a Color Computer 3 with a disk drive. It is [advertised in The Rainbow of September 1987](https://archive.org/stream/rainbowmagazine-1987-09/The_Rainbow_Magazine_09_1987_djvu.txt), which says that its data compression saves up to 70 percent of the disk space.

## Related formats

- [TRS-80 Color Computer CLP / MAX / P11](../t/trs-80-color-computer-clp-max-p11.md), the pictures of the earlier CoCo Max
- [Color Max 3 picture (MGE)](../c/color-max-3-mge.md), the format of a rival program

## Technical specification

From coco-tools. The CoCo Image Viewer names coco-tools as its source, so it is no independent check. For the packing of a line the article in The Rainbow says the same as coco-tools; for the header no second source was found.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | bit 7: two pages; bit 0: no patterns in the file |
| 1 | 16 | palette |
| 17 | 1 | animation rate |
| 18 | 1 | cycle rate |
| 19 | 8 | the colours of the cycle |
| 27 | 1 | bit 7: animation on |
| 28 | 1 | bit 7: cycling on |
| 29 | 243 | patterns, only when bit 0 of the first byte is clear |

A palette byte has two bits for each colour. Bits 5, 4 and 3 are the high bits of red, green and blue, and bits 2, 1 and 0 the low bits.

**Pixels.** Each page begins with a byte for the number of its lines. A line has 160 bytes with two pixels each, the left one in the high half. The line begins with a control byte:

- 128 or more: 160 plain bytes follow.
- Less than 128: 20 bytes of first flags follow, then as many bytes of second flags as the control byte says, then the data bytes.

In a packed line, each of the 160 bytes takes one bit of the first flags, high bit first. If it is 0, the byte is the same as the one to its left; for the first byte this is the last byte of the line above. If it is 1, one bit of the second flags follows: 0 repeats the byte from the line above, 1 takes a new byte from the data. The second page goes on from the last line of the first. Before the first line all bytes are zero.

## Open questions and notes

None recorded yet.

## Sources

- [cm3toppm.py](https://github.com/jamieleecho/coco-tools/blob/19a7c0c5144fa7abcbad5597e19a7f2ad5572e8b/coco/cm3toppm.py)
- [CoCo picture formats](https://github.com/jamieleecho/coco-image-viewer/blob/e1e15399921f4b5d4a0f47c288878ecc94c211fe/documentation/COCO-PICS-FORMATS.md)
- [Displaying Picture Files, part 3](https://archive.org/stream/rainbowmagazine-1990-12/The_Rainbow_Magazine_12_1990_djvu.txt)
- [Color Computer 1/2/3 Hardware Programming](https://www.lomont.org/software/misc/coco/Lomont_CoCoHardware.pdf)
