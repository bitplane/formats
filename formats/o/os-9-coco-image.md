---
id: os-9-coco-image
name: "OS-9 image (Color Computer 3)"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["TRS-80 Color Computer"]
developers: []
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
needs: ["date", "samples", "documentation", "original software", "developer"]
---

# OS-9 image (Color Computer 3)

A small picture for OS-9 windows on the Color Computer 3, with a header of seven bytes and plain pixels.

## How to recognise it

There is no signature. The first byte is 5, 6 or 8, and the last two bytes of the header give the length of the rest of the file.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [coco-tools](https://github.com/jamieleecho/coco-tools/blob/19a7c0c5144fa7abcbad5597e19a7f2ad5572e8b/coco/png_utilities.py) | writes the images from PNG, with source; part of its code was written with an AI assistant |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [png_utilities.py](https://github.com/jamieleecho/coco-tools/blob/19a7c0c5144fa7abcbad5597e19a7f2ad5572e8b/coco/png_utilities.py), the program that writes the images

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched on 28 December 2026, titles and texts; it has manuals and disk collections of OS-9, and no program was found there that names this kind of image.

## Related formats

- [Multi-Vue icon](../m/multi-vue-icon.md), written by the same program without a header
- [VEF picture (OS-9)](../v/vef-os-9-picture.md), whole screens of OS-9

## Technical specification

From coco-tools, which only writes the format. No second source was found. All numbers have the high byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | kind: 5 for 2 colours, 6 for 4 colours, 8 for 16 colours |
| 1 | 2 | width in pixels |
| 3 | 2 | height |
| 5 | 2 | number of bytes that follow |
| 7 | | pixels |

Lines run from top to bottom and are filled up to whole bytes. The leftmost pixel is in the highest bits. The file holds no colours. The program can also write a mask, in which each pixel is either 0 or the highest colour number.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [png_utilities.py](https://github.com/jamieleecho/coco-tools/blob/19a7c0c5144fa7abcbad5597e19a7f2ad5572e8b/coco/png_utilities.py)
