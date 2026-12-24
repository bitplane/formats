---
id: vips-matrix
name: "libvips matrix"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["mat"]
mime_types: []
platforms: []
developers: ["libvips"]
first_released: "<=2011"
date_basis: "sourced limit: the header of matrixsave.c and matrixload.c names May 2011"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "mime type"]
---

# libvips matrix

A small text file with a table of numbers, used by the image library libvips. The numbers are usually a filter for sharpening or blurring, but libvips opens the table as a picture with one channel, one number to a pixel.

## How to recognise it

There is no signature. libvips reads the first line and accepts the file if the line has a width and a height in whole numbers, perhaps with a scale and an offset after them. The ending `.mat` is much better known from [MATLAB](../m/matlab-mat-file-image.md), whose files are not laid out like this.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| [libvips](https://github.com/libvips/libvips) | Reads and writes the format |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [matrixload.c](https://github.com/libvips/libvips/blob/e5f525ece33bbb5fc17f7d8f45ae2a032281e5e8/libvips/foreign/matrixload.c) and [matrixsave.c](https://github.com/libvips/libvips/blob/e5f525ece33bbb5fc17f7d8f45ae2a032281e5e8/libvips/foreign/matrixsave.c), the reader and writer of libvips.

## Samples

None recorded yet.

## Original software

libvips.

## Related formats

- [VIPS](../v/vips.md) is the library's own format for pictures.

## Technical specification

Text, one line for each row of numbers.

| Line | Content |
|---|---|
| 1 | width, height, and if needed scale and offset |
| 2 and on | one row each, with as many numbers as the width says |

- Width and height are whole numbers from 1 to 100,000.
- The scale is 1 and the offset is 0 when they are missing. A scale of 0 is an error.
- Numbers may have a fraction and an exponent. The decimal sign is a point in every language.
- Spaces and tabs stand between the numbers. Characters after the last number of a row, and lines after the last row, are ignored.

The numbers are kept as 64-bit floating point. The scale and the offset are not applied when the file is read; they are passed on with the picture. The writer leaves both out when they are 1 and 0.

An example with a filter of 3 by 3:

```
3 3 8 0
-1 -1 -1
-1 16 -1
-1 -1 -1
```

## Open questions and notes

- A comment in the reader says that commas and quotation marks may also stand between the numbers. The code splits the lines at spaces and tabs only.
- Only libvips was found to use the format.

## Sources

- [matrixload.c](https://github.com/libvips/libvips/blob/e5f525ece33bbb5fc17f7d8f45ae2a032281e5e8/libvips/foreign/matrixload.c)
- [matrixsave.c](https://github.com/libvips/libvips/blob/e5f525ece33bbb5fc17f7d8f45ae2a032281e5e8/libvips/foreign/matrixsave.c)
