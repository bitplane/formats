---
id: coco-pix-digitised-picture
name: "Color Computer PIX picture"
also_known_as: ["PIX"]
kinds: []
extensions: [".pix"]
mime_types: []
platforms: ["TRS-80 Color Computer"]
developers: []
first_released: "unknown"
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

# Color Computer PIX picture

Square pictures in 16 shades of grey for the Color Computer, stored column by column without a header.

## How to recognise it

Extension `.pix`. There is no signature and no header. The length in bytes is half the square of the side: 32,768 bytes for 256x256 pixels. Other pictures of the Color Computer with the same extension are in black and white, see [TRS-80 Color Computer CLP / MAX / P11](../t/trs-80-color-computer-clp-max-p11.md).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [coco-tools](https://github.com/jamieleecho/coco-tools/blob/19a7c0c5144fa7abcbad5597e19a7f2ad5572e8b/coco/pixtopgm.py) | converts to PGM, with source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [pixtopgm.py](https://github.com/jamieleecho/coco-tools/blob/19a7c0c5144fa7abcbad5597e19a7f2ad5572e8b/coco/pixtopgm.py) by Mathieu Bouchard and Jamie Cho, a converter

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Rascan digitised picture](../r/rascan-digitised-picture.md), digitised pictures of the Color Computer 3

## Technical specification

From coco-tools. No second reader was found.

Two pixels are in a byte, the first one in the high half. The pixels run down the first column, then down the next one to the right. The side of the picture is the square root of twice the file length. The value 0 is white and 15 is black.

## Open questions and notes

It is not known which program wrote these files.

## Sources

- Date: no source
- [pixtopgm.py](https://github.com/jamieleecho/coco-tools/blob/19a7c0c5144fa7abcbad5597e19a7f2ad5572e8b/coco/pixtopgm.py)
