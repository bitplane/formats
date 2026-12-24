---
id: vef-os-9-picture
name: "VEF picture (OS-9)"
also_known_as: ["VEF", "VDG Enhanced"]
kinds: []
extensions: [".vef"]
mime_types: []
platforms: ["TRS-80 Color Computer"]
developers: []
first_released: "<=1987"
date_basis: "sourced limit: The Rainbow, August 1987, reports the first VEF pictures on Delphi"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["developer", "original software"]
---

# VEF picture (OS-9)

Screen pictures for OS-9 Level 2 on the Color Computer 3, plain or packed ("squashed"). The Rainbow explains the name as "VDG Enhanced".

## How to recognise it

Extension `.vef`. There is no signature. The first byte is 0 for a plain and 128 for a packed picture, the second is a number from 0 to 4, and the next 16 bytes are colours from 0 to 63. A plain file has 32,018 or 16,018 bytes.

## Versions and variants

| Second byte | Picture | Screen type of OS-9 |
|---|---|---|
| 0 | 320x200, 16 colours | 8 |
| 1 | 640x200, 4 colours | 7 |
| 2 | 160x200, 16 colours | not given |
| 3 | 320x200, 4 colours | 6 |
| 4 | 640x200, 2 colours | 5 |

## What opens it

| Program | What it does |
|---|---|
| [coco-tools](https://github.com/jamieleecho/coco-tools/blob/19a7c0c5144fa7abcbad5597e19a7f2ad5572e8b/coco/veftopng.py) | converts to PNG, with source; the kind with two colours is recognised but its pixels are not converted |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Displaying Picture Files, part 1](https://archive.org/stream/rainbowmagazine-1990-10/The_Rainbow_Magazine_10_1990_djvu.txt) by Tim Kientzle in The Rainbow, October 1990: the header; [part 2](https://archive.org/stream/rainbowmagazine-1990-11/The_Rainbow_Magazine_11_1990_djvu.txt), November 1990, the packing; both with a viewer in BASIC09
- [veftopng.py](https://github.com/jamieleecho/coco-tools/blob/19a7c0c5144fa7abcbad5597e19a7f2ad5572e8b/coco/veftopng.py) by Travis Poppe and Jamie Cho, a converter

## Samples

- [Ten pictures in coco-tools](https://github.com/jamieleecho/coco-tools/tree/19a7c0c5144fa7abcbad5597e19a7f2ad5572e8b/coco/samples)

## Original software

A viewer called Pix was in the Graphics topic of the OS-9 group on Delphi, says [The Rainbow of August 1987](https://archive.org/stream/rainbowmagazine-1987-08/The_Rainbow_Magazine_08_1987_djvu.txt). Two of the first pictures were converted from the Atari ST.

## Related formats

- [Color Max 3 picture (MGE)](../c/color-max-3-mge.md); people converted VEF pictures to MGE for use outside OS-9

## Technical specification

From coco-tools and the articles in The Rainbow, which agree. Only the articles give kind 2.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | 128: packed; 0: plain |
| 1 | 1 | kind of picture, see above |
| 2 | 16 | palette |
| 18 | | pixels |

A palette byte has two bits for each colour. Bits 5, 4 and 3 are the high bits of red, green and blue, and bits 2, 1 and 0 the low bits.

The pixels run from left to right and top to bottom, the leftmost one in the highest bits of a byte, with 4 bits each for 16 colours and 2 bits for 4 colours. The layout with two colours isn't in the converter.

**Packed pictures** have 400 blocks, two for each line. Each begins with a byte that counts the packed bytes after it. A block unpacks to 80 bytes, or 40 bytes for the kinds 3 and 4. In a block, a byte above 128 is a count plus 128, and the next byte is repeated that many times. Any other byte is the number of plain bytes that follow. Some early programs wrote more bytes than they should; readers cut each block at its size.

By custom a picture with 192 lines has 8 empty lines on top. If the colours cycle, numbers 8 to 15 take part.

## Open questions and notes

None recorded yet.

## Sources

- [Displaying Picture Files, part 1](https://archive.org/stream/rainbowmagazine-1990-10/The_Rainbow_Magazine_10_1990_djvu.txt)
- [part 2](https://archive.org/stream/rainbowmagazine-1990-11/The_Rainbow_Magazine_11_1990_djvu.txt)
- [veftopng.py](https://github.com/jamieleecho/coco-tools/blob/19a7c0c5144fa7abcbad5597e19a7f2ad5572e8b/coco/veftopng.py)
