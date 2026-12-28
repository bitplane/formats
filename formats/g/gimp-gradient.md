---
id: gimp-gradient
name: "GIMP gradient"
also_known_as: ["GGR"]
kinds: ["raster", "vector"]
extensions: ["ggr"]
mime_types: ["application/x-gimp-gradient"]
platforms: ["Linux", "Windows", "macOS"]
developers: ["GIMP"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date"]
---

# GIMP gradient

One colour blend of the picture program GIMP, as plain text. The blend is cut into segments. Each segment runs from one colour to another in a way of its own.

## How to recognise it

The first line is `GIMP Gradient`.

## Versions and variants

The older form has no name; the number of segments is then already in the second line. A segment may also lack its last two numbers.

## What opens it

| Program | What it does |
|---|---|
| [GIMP](https://github.com/GNOME/gimp/blob/b2325c1df8409e59c088482c5b2381e044aa0a29/app/core/gimpgradient-load.c) (C) | reads and writes |
| [Krita](https://github.com/KDE/krita/blob/dd8726dc78dcababb9ac6f884be5d8abd2db27a1/libs/pigment/resources/KoSegmentGradient.cpp) (C++) | reads |
| [SwatchBooker](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/gimp_ggr.py) (Python) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [gimpgradient-load.c](https://github.com/GNOME/gimp/blob/b2325c1df8409e59c088482c5b2381e044aa0a29/app/core/gimpgradient-load.c) of GIMP

## Samples

- [Gradients that come with GIMP](https://github.com/GNOME/gimp/tree/b2325c1df8409e59c088482c5b2381e044aa0a29/data/gradients): 78 `.ggr` files, such as `Abstract_1.ggr`

## Original software

GIMP.

## Related formats

- [GIMP palette](../g/gimp-palette.md), [GIMP Brush](../g/gimp-brush.md) and [GIMP Pattern](../g/gimp-pattern.md), other sets for GIMP
- [Photoshop Gradient](../p/photoshop-gradient.md), the blends of Photoshop
- [Scalable Vector Graphics](../s/scalable-vector-graphics.md), into which GIMP can also write blends

## Technical specification

| Line | Content |
|---|---|
| 1 | `GIMP Gradient` |
| 2 | `Name: ` and the name, in UTF-8 |
| 3 | number of segments |
| others | one segment each |

A segment is a line of numbers with blanks between them.

| Number | Meaning |
|---|---|
| 1, 2, 3 | left end, middle and right end, from 0 to 1 |
| 4 to 7 | red, green, blue and opacity at the left end, from 0 to 1 |
| 8 to 11 | the same at the right end |
| 12 | how the change runs |
| 13 | how colours are mixed |
| 14, 15 | where the left and the right colour come from; may be missing |

| Value | Number 12 | Number 13 | Numbers 14 and 15 |
|---|---|---|---|
| 0 | straight | in RGB | the colour in the line |
| 1 | curved | in HSV, against the clock | foreground colour of the program |
| 2 | sine | in HSV, with the clock | foreground colour, see-through |
| 3 | sphere, rising | | background colour |
| 4 | sphere, falling | | background colour, see-through |
| 5 | step | | |

The segments must follow each other without a gap. The first starts at 0 and the last ends at 1, otherwise GIMP refuses the file.

## Open questions and notes

- SwatchBooker doesn't know the step.

## Sources

- Date: no source
- [gimpgradient-load.c](https://github.com/GNOME/gimp/blob/b2325c1df8409e59c088482c5b2381e044aa0a29/app/core/gimpgradient-load.c)
