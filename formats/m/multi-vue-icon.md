---
id: multi-vue-icon
name: "Multi-Vue icon"
also_known_as: []
kinds: ["raster", "icon or cursor"]
extensions: []
mime_types: []
platforms: ["TRS-80 Color Computer"]
developers: ["Microware Systems Corporation"]
first_released: "<=1987"
date_basis: "sourced limit: the manual of Multi-Vue is of 1987"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Multi-Vue icon

Icons of Multi-Vue, a graphical desktop for OS-9 on the Color Computer 3: 24x24 pixels in four colours, with no header.

## How to recognise it

144 bytes without a signature or header. The manual has no fixed ending; its example is a file `icon.scred` in the folder `ICONS`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [coco-tools](https://github.com/jamieleecho/coco-tools/blob/19a7c0c5144fa7abcbad5597e19a7f2ad5572e8b/coco/png_utilities.py) | writes icons from PNG, with source; part of its code was written with an AI assistant |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Multi-Vue, manual](https://archive.org/details/Multi-Vue_1987_Tandy), Tandy, 1987: pages 9-22 to 9-25 tell how the desktop finds an icon, and begin a dump of one
- [png_utilities.py](https://github.com/jamieleecho/coco-tools/blob/19a7c0c5144fa7abcbad5597e19a7f2ad5572e8b/coco/png_utilities.py), the program that writes the icons

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [OS-9 image (Color Computer 3)](../o/os-9-coco-image.md), written by the same program with a header

## Technical specification

From coco-tools, which only writes the format. The manual agrees on the size and the four colours.

24 lines of 6 bytes, from top to bottom. A byte has four pixels, the leftmost in the highest bits. The colours are the first four of the palette in Multi-Vue's settings file `env.file`, where they are lines such as `PALET0=3,3,3` with red, green and blue from 0 to 3. The icon file holds no colours.

## Open questions and notes

- By the manual, an icon is a bitmap for the system's Get/Put buffer. It belongs to a program or its data files through a small text file (AIF) that names it in its third line.

## Sources

- [png_utilities.py](https://github.com/jamieleecho/coco-tools/blob/19a7c0c5144fa7abcbad5597e19a7f2ad5572e8b/coco/png_utilities.py)
- Developer and date: [manual of Multi-Vue](https://archive.org/details/Multi-Vue_1987_Tandy): copyright 1987 by Microware Systems Corporation, licensed to Tandy
