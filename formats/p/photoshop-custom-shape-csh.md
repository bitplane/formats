---
id: photoshop-custom-shape-csh
name: "Photoshop custom shapes (CSH)"
also_known_as: ["Adobe Photoshop Custom Shape"]
kinds: ["vector", "document, catalogue or container"]
extensions: ["csh"]
mime_types: []
platforms: ["Windows", "Classic Mac OS", "macOS"]
developers: ["Adobe"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples", "documentation"]
---

# Photoshop custom shapes (CSH)

A collection of shapes for the shape tool of Photoshop. Each shape has a name and an outline made of Bézier curves.

## How to recognise it

`cush` at the start, then the number 2 in 4 bytes, high byte first.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| - [ag-psd](https://github.com/Agamnentzar/ag-psd) | reads the shapes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ag-psd, [csh.ts](https://github.com/Agamnentzar/ag-psd/blob/2fb6ea811587bf2f3674936f293c0bdafc751fff/src/csh.ts), [additionalInfo.ts](https://github.com/Agamnentzar/ag-psd/blob/2fb6ea811587bf2f3674936f293c0bdafc751fff/src/additionalInfo.ts) and [psdReader.ts](https://github.com/Agamnentzar/ag-psd/blob/2fb6ea811587bf2f3674936f293c0bdafc751fff/src/psdReader.ts): code of the reader

## Samples

None recorded yet.

## Original software

- Adobe Photoshop

## Related formats

- [PSD](../p/psd.md), which stores outlines in the same way
- [Photoshop brush](../p/photoshop-brush.md)

## Technical specification

Numbers have the high byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | `cush` |
| 4 | 4 | version, 2 |
| 8 | 4 | number of shapes |
| 12 | | the shapes |

A shape:

| Size | Meaning |
| --- | --- |
| 4 | number of letters in the name |
| 2 each | the letters, UTF-16 |
| 0 to 3 | filling, so that the next field starts at a multiple of 4, counted from the start of the file |
| 4 | version of the shape, 1 |
| 4 | size of the rest of the shape |
| 1 | length of the identifier |
| | identifier |
| 4 × 4 | box: top, left, bottom, right, whole numbers |
| 26 each | records of the outline |

**Records of the outline.** The first 2 bytes give the kind, 24 bytes follow.

| Kind | Content |
| --- | --- |
| 0 | begins a closed path: number of points (2), way of joining (2), flags (2), 18 bytes that the reader skips |
| 3 | begins an open path, otherwise like 0 |
| 1, 2 | point of a closed path, 1 with linked handles, 2 with free ones |
| 4, 5 | the same for an open path |
| 6 | 24 bytes that are skipped |
| 7 | clipboard: top, left, bottom, right, resolution (4 each), 4 unused |
| 8 | 1 if the area is filled at the beginning (2), 22 unused |

- A point has three pairs: the handle before it, the point itself, the handle after it. Each pair gives y first, then x. A value has 4 bytes with sign, 24 of the bits after the point. Multiplied by the height (y) or width (x) of the box it gives the place in the box.
- Ways of joining with the paths before: 0 exclude where they overlap, 1 combine, 2 subtract, 3 intersect, −1 belongs to the path before.
- Flags 2 stands for filling by the "non-zero" rule, everything else for "even-odd".

## Open questions and notes

- A note in the code doubts that the box is read rightly.
- Adobe has its own description of the format. It wasn't opened for this page.
- This rests on one reader. No search for a second one was made.

## Sources

- Date: no source
- [csh.ts](https://github.com/Agamnentzar/ag-psd/blob/2fb6ea811587bf2f3674936f293c0bdafc751fff/src/csh.ts)
- [additionalInfo.ts](https://github.com/Agamnentzar/ag-psd/blob/2fb6ea811587bf2f3674936f293c0bdafc751fff/src/additionalInfo.ts)
- [psdReader.ts](https://github.com/Agamnentzar/ag-psd/blob/2fb6ea811587bf2f3674936f293c0bdafc751fff/src/psdReader.ts)
