---
id: the-rat-picture
name: "The Rat picture"
also_known_as: ["RAT"]
kinds: []
extensions: [".rat"]
mime_types: []
platforms: ["TRS-80 Color Computer"]
developers: []
first_released: "<=1990"
date_basis: "sourced limit: The Rat is named in The Rainbow, October 1990"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "documentation", "developer"]
---

# The Rat picture

Packed pictures in 16 colours from The Rat, a graphics package for the Color Computer 3 that came with its own mouse.

## How to recognise it

Extension `.rat`. There is no signature. The second byte is not 0, and the 16 bytes from offset 3 are colours from 0 to 63.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [coco-tools](https://github.com/jamieleecho/coco-tools/blob/19a7c0c5144fa7abcbad5597e19a7f2ad5572e8b/coco/rattoppm.py) | converts to PPM, with source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [rattoppm.py](https://github.com/jamieleecho/coco-tools/blob/19a7c0c5144fa7abcbad5597e19a7f2ad5572e8b/coco/rattoppm.py) by Mathieu Bouchard and Jamie Cho, a converter
- [Displaying Picture Files, part 2](https://archive.org/stream/rainbowmagazine-1990-11/The_Rainbow_Magazine_11_1990_djvu.txt) by Tim Kientzle in The Rainbow, November 1990: names the RAT format and explains its kind of packing
- [Rat Graphics Package](https://tlindner.macmess.org/?p=8), a blog post on the package and its mouse

## Samples

None were found.

## Original software

The Rat. A [clip art advertisement of October 1990](https://archive.org/stream/rainbowmagazine-1990-10/The_Rainbow_Magazine_10_1990_djvu.txt) names it.

## Related formats

- [CoCo Max III picture](../c/cocomax-3-picture.md) and [Color Max 3 picture (MGE)](../c/color-max-3-mge.md), pictures of rival programs

## Technical specification

From coco-tools. For the escape value the article in The Rainbow says the same: an escape code, a count, a value. It doesn't describe the header, and no second reader was found.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | escape value |
| 1 | 1 | not 0: packed |
| 2 | 1 | named "bcolor" in the converter, which doesn't use it |
| 3 | 16 | palette |
| 19 | | packed pixels |

A palette byte has two bits for each colour. Bits 5, 4 and 3 are the high bits of red, green and blue, and bits 2, 1 and 0 the low bits.

The picture has 320x199 pixels, two in a byte, the left one in the high half. A byte that isn't the escape value stands for itself. After the escape value come a count and the byte to repeat.

## Open questions and notes

- The converter takes only three bits for the right pixel of each pair and four for the left one. This looks like a slip, as the palette has 16 colours. No file was opened to check it.
- The converter refuses files where the second byte is 0. What they look like is not known.
- That the extension `.rat` belongs to this package is taken from the name and the computer. The converter doesn't say it.

## Sources

- [rattoppm.py](https://github.com/jamieleecho/coco-tools/blob/19a7c0c5144fa7abcbad5597e19a7f2ad5572e8b/coco/rattoppm.py)
- [Displaying Picture Files, part 2](https://archive.org/stream/rainbowmagazine-1990-11/The_Rainbow_Magazine_11_1990_djvu.txt)
- [Rat Graphics Package](https://tlindner.macmess.org/?p=8)
