---
id: coco-pix-digitised-picture
name: "Color Computer PIX picture"
also_known_as: ["PIX"]
kinds: ["raster"]
extensions: ["pix"]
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
needs: ["date", "samples", "documentation"]
---

# Color Computer PIX picture

Square pictures in 16 shades of grey for the Color Computer, stored column by column without a header. They come from the Digisector DS-69, a video digitiser.

## How to recognise it

Extension `.pix`. There is no signature and no header. The length in bytes is half the square of the side: 32,768 bytes for 256x256 pixels and 8,192 for 128x128. Other pictures of the Color Computer with the same extension are in black and white, see [TRS-80 Color Computer CLP / MAX / P11](../t/trs-80-color-computer-clp-max-p11.md).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [coco-tools](https://github.com/jamieleecho/coco-tools/blob/19a7c0c5144fa7abcbad5597e19a7f2ad5572e8b/coco/pixtopgm.py) | converts to PGM, with source; some later commits in its repository are marked as written with an AI assistant |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [pixtopgm.py](https://github.com/jamieleecho/coco-tools/blob/19a7c0c5144fa7abcbad5597e19a7f2ad5572e8b/coco/pixtopgm.py) by Mathieu Bouchard and Jamie Cho, a converter
- [DS-69 digitizer revisited](https://subethasoftware.com/2025/12/04/ds-69-digitizer-revisited/), a former owner's article of 2025: a BASIC program that prints such a file

## Samples

None recorded yet.

## Original software

In the [list of applications](https://colorcomputerarchive.com/repo/Disks/Applications/) of the Color Computer Archive:

- Digisector DS-69 (The Micro Works)
- DS69View (Steve Ricketts), for the Color Computer 3

None of them was opened for this page.

## Related formats

- [Rascan digitised picture](../r/rascan-digitised-picture.md), digitised pictures of the Color Computer 3

## Technical specification

From coco-tools. No second reader was found.

Two pixels are in a byte, the first one in the high half. The pixels run down the first column, then down the next one to the right. The side of the picture is the square root of twice the file length. The value 0 is white and 15 is black.

## Open questions and notes

- coco-tools names the Digisector in its first lines. The article shows a file of 128×128 pixels, and its BASIC program also expects the picture column by column, 64 bytes for each column.
- Which program saved the files isn't said in either source.

## Sources

- Date: no source
- [pixtopgm.py](https://github.com/jamieleecho/coco-tools/blob/19a7c0c5144fa7abcbad5597e19a7f2ad5572e8b/coco/pixtopgm.py)
- [DS-69 digitizer revisited](https://subethasoftware.com/2025/12/04/ds-69-digitizer-revisited/)
