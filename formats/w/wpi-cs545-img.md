---
id: wpi-cs545-img
name: "WPI CS545 image"
also_known_as: []
kinds: ["raster"]
extensions: ["img"]
mime_types: []
platforms: []
developers: ["Worcester Polytechnic Institute"]
first_released: "1997"
date_basis: "sourced: the first entry in the history of the source file"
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

# WPI CS545 image

A minimal picture file for the exercises of an image-processing course, CS545, at Worcester Polytechnic Institute: a header of six bytes and raw pixels in grey or colour.

## How to recognise it

There is no signature. The file length must be 6 + columns × rows × colours, with colours 1 or 3.

## Versions and variants

No variants are known.

## What opens it

| Program | What it does |
|---|---|
| img.c | the course's own reading and writing routines, in C |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [img.c](https://web.cs.wpi.edu/~cs545/2011f/software/img.c): reading and writing.
- [img.h](https://web.cs.wpi.edu/~cs545/2011f/software/img.h): the limits and the picture structure.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Raw bitmap](../r/raw-bitmap.md)

## Technical specification

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 2 | Columns, high byte first |
| 2 | 2 | Rows, high byte first |
| 4 | 2 | Colours, high byte first: 1 for grey, 3 for colour |
| 6 | | Pixels |

The routines allow at most 2,048 columns and 2,048 rows. Pixels are bytes, 0 for black and 255 for white, stored row by row with nothing between the rows. With three colours the bytes of a pixel stand together.

## Open questions and notes

None recorded yet.

## Sources

- [img.c](https://web.cs.wpi.edu/~cs545/2011f/software/img.c)
- [img.h](https://web.cs.wpi.edu/~cs545/2011f/software/img.h)
