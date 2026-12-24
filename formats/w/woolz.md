---
id: woolz
name: "Woolz object file"
also_known_as: ["WLZ"]
kinds: ["scientific or geospatial", "raster and vector"]
extensions: ["wlz"]
mime_types: []
platforms: ["Unix", "Linux", "Windows", "macOS"]
developers: ["MRC Human Genetics Unit", "University of Edinburgh"]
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
needs: ["date", "samples"]
---

# Woolz object file

The file format of Woolz, a software library of the MRC Human Genetics Unit in Edinburgh. It was first made for scanning microscope slides and studying chromosomes, and later used for the unit's atlas of the mouse embryo. Its special idea is that a picture isn't a rectangle: an object is a region of any shape, with grey values or colours only for the pixels inside it. The same format also stores outlines, meshes, histograms and changes of shape.

## How to recognise it

There is no signature. The first byte is the kind of the object: 1 for a picture, 2 for a stack of pictures. For a picture the second byte is 1 or 2, followed by four 32-bit numbers, low byte first: first row, last row, first column, last column.

## Versions and variants

| First byte | Object |
|---|---|
| 1 | region in the plane, with or without values |
| 2 | region in space, with or without values |
| 3 | region with a change of position |
| 4 | 3D warp |
| 10, 11 | polygon, tree of outlines |
| 13 | histogram |
| 15 | contour or surface |
| 16, 17, 18 | mesh of triangles, of tetrahedra, of triangles in space |
| 20, 21, 30 | rectangle, points, spline |
| 63 | affine transform |
| 80, 81 | several objects together |
| 90 | table of values |
| 127 | empty object |

## What opens it

| Program | What it does |
|---|---|
| Woolz | the library itself, with tools for conversion |
| Bio-Formats | read and wrote it with the Woolz library; version 6.13.0 still lists it, the source linked on our other pages no longer has it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Woolz, `WlzReadObj.c`](https://github.com/ma-tech/Woolz/blob/5ab012fff0fb50186d6ea8508f0d8b3063c45dc3/libWlz/WlzReadObj.c): the reader for every kind of object
- [Woolz, `WlzType.h`](https://github.com/ma-tech/Woolz/blob/5ab012fff0fb50186d6ea8508f0d8b3063c45dc3/libWlz/WlzType.h): all numbers of kinds and types
- [Bio-Formats 6.13.0, Woolz](https://bio-formats.readthedocs.io/en/v6.13.0/formats/woolz.html): ending and maker
- [Woolz, `Readme.md`](https://github.com/ma-tech/Woolz/blob/5ab012fff0fb50186d6ea8508f0d8b3063c45dc3/Readme.md): the history of the library and its converter `WlzExtFFConvert`

## Samples

None recorded yet.

## Original software

The [Woolz source](https://github.com/ma-tech/Woolz) is public.

## Related formats

None known.

## Technical specification

Numbers are 32 bits, low byte first, unless said otherwise. A 32-bit fraction is in the VAX form: the bytes come in the order 2, 1, 4, 3 (counted from the highest), and the highest is 1 too large. 8-byte fractions are in the usual form, low byte first. A type byte of 0 means "nothing here".

**Picture (first byte 1)**: region, values, properties.

*Region*: a type byte, then first row, last row, first column, last column.

- Type 2, rectangle: nothing more.
- Type 1, intervals: for each row the number of intervals. Then all intervals, row by row: first and last column of each, both counted from the first column of the region.

*Values*: a byte for the kind of value: 1 = 32-bit number, 2 = 16-bit number, 3 = 8-bit, 4 = 32-bit fraction, 5 = 8-byte fraction, 7 = colour with opacity. Then a byte for how the values are packed, with the same numbers: 32-bit values can be stored as 16 or 8 bits, 16-bit values as 8 bits. Then the value of the background, 4 bytes for whole numbers. Then the values of the pixels inside the region, row by row and interval by interval, without gaps. Larger pictures can have values in tiles instead, with kinds of their own.

**Stack (first byte 2)**: a type byte (1; old files have 2), then first and last plane, first and last row, first and last column; three fractions for the size of a voxel in x, y and z; one fraction per plane, which is read and ignored; then the region of each plane, as above. After that a byte 1, the background, and the values of each plane, as above. Tiles are possible here too.

**Properties**: a list of further data such as names and texts.

## Open questions and notes

- Whether the pixels of a region are to be drawn on a rectangle, and in which colour the rest is, is up to the program: only the background value is stored.

## Sources

- Date: no source
- [Woolz, `WlzReadObj.c`](https://github.com/ma-tech/Woolz/blob/5ab012fff0fb50186d6ea8508f0d8b3063c45dc3/libWlz/WlzReadObj.c)
- [Woolz, `WlzType.h`](https://github.com/ma-tech/Woolz/blob/5ab012fff0fb50186d6ea8508f0d8b3063c45dc3/libWlz/WlzType.h)
- [Bio-Formats 6.13.0, Woolz](https://bio-formats.readthedocs.io/en/v6.13.0/formats/woolz.html)
- [Woolz, `Readme.md`](https://github.com/ma-tech/Woolz/blob/5ab012fff0fb50186d6ea8508f0d8b3063c45dc3/Readme.md)
