---
id: coco-3-hrs
name: "Color Computer 3 HRS picture"
also_known_as: ["HRS"]
kinds: []
extensions: ["hrs"]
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
needs: ["date", "samples", "original software", "documentation", "developer"]
---

# Color Computer 3 HRS picture

Plain screen pictures of the Color Computer 3 in 16 colours, with the palette in front.

## How to recognise it

Extension `.hrs`. There is no signature. The first 16 bytes are colours from 0 to 63. A picture of 320x192 pixels has 30,736 bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [coco-tools](https://github.com/jamieleecho/coco-tools/blob/19a7c0c5144fa7abcbad5597e19a7f2ad5572e8b/coco/hrstoppm.py) | converts to PPM, with source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [hrstoppm.py](https://github.com/jamieleecho/coco-tools/blob/19a7c0c5144fa7abcbad5597e19a7f2ad5572e8b/coco/hrstoppm.py) by Mathieu Bouchard and Jamie Cho, a converter

## Samples

None recorded yet.

## Original software

No program was found that is known to write these files. The lists of [applications](https://colorcomputerarchive.com/repo/Disks/Applications/) and [utilities](https://colorcomputerarchive.com/repo/Disks/Utilities/) of the Color Computer Archive were searched.

## Related formats

- [CoCo Max III picture](../c/cocomax-3-picture.md) and [Color Max 3 picture (MGE)](../c/color-max-3-mge.md), packed pictures of the same computer

## Technical specification

From coco-tools. No second reader was found.

16 bytes of palette, then the pixels without packing. Two pixels are in a byte, the left one in the high half. Lines run from top to bottom. The file doesn't give the size: the converter takes 320x192 unless told otherwise, and has an option to skip bytes at the start.

A palette byte has two bits for each colour. Bits 5, 4 and 3 are the high bits of red, green and blue, and bits 2, 1 and 0 the low bits.

## Open questions and notes

It is not known which program wrote these files.

## Sources

- Date: no source
- [hrstoppm.py](https://github.com/jamieleecho/coco-tools/blob/19a7c0c5144fa7abcbad5597e19a7f2ad5572e8b/coco/hrstoppm.py)
