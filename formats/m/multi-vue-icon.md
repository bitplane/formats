---
id: multi-vue-icon
name: "Multi-Vue icon"
also_known_as: []
kinds: ["raster image", "icon or cursor"]
extensions: []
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
needs: ["date", "samples", "documentation", "developer"]
---

# Multi-Vue icon

Icons of Multi-Vue, a graphical desktop for OS-9 on the Color Computer 3: 24x24 pixels in four colours, with no header.

## How to recognise it

144 bytes without a signature or header. The extension is not known.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [coco-tools](https://github.com/jamieleecho/coco-tools/blob/19a7c0c5144fa7abcbad5597e19a7f2ad5572e8b/coco/png_utilities.py) | writes icons from PNG, with source; part of its code was written with an AI assistant |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [png_utilities.py](https://github.com/jamieleecho/coco-tools/blob/19a7c0c5144fa7abcbad5597e19a7f2ad5572e8b/coco/png_utilities.py), the program that writes the icons

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [OS-9 image (Color Computer 3)](../o/os-9-coco-image.md), written by the same program with a header

## Technical specification

From coco-tools, which only writes the format. No second source was found.

24 lines of 6 bytes, from top to bottom. A byte has four pixels, the leftmost in the highest bits. The colours are the first four of the palette in Multi-Vue's settings file `env.file`, where they are lines such as `PALET0=3,3,3` with red, green and blue from 0 to 3. The icon file holds no colours.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [png_utilities.py](https://github.com/jamieleecho/coco-tools/blob/19a7c0c5144fa7abcbad5597e19a7f2ad5572e8b/coco/png_utilities.py)
