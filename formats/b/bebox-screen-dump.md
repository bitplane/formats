---
id: bebox-screen-dump
name: "BeBox screen dump"
also_known_as: ["BeBox ImageViewer clip"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["BeOS"]
developers: ["Be, Inc."]
first_released: "<=1996"
date_basis: "sourced limit: the date of the Amiga datatype that reads it, 28 November 1996"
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

# BeBox screen dump

The picture a BeBox computer saves when the "PrtSc" key is pressed. Clips saved by the ImageViewer program have the same form. It is a plain copy of the pixels with a small header.

## How to recognise it

There is no signature. The length of the file is 24 plus the number at position 20, and the number at position 16 is 4 or 8.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Be datatype 43.1](https://aminet.net/util/dtype/Be_DataType.readme) | reads, on an Amiga; public domain, with source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Be datatype 43.1](https://aminet.net/util/dtype/Be_DataType.readme) by Edmund Vermeulen, with source code and a guide

## Samples

None recorded yet.

## Original software

- [BeOS 1.1d7.1](https://archive.org/details/be-os-1-1d-7-1), Be, 1996, for the BeBox
- [BeOS 5 Personal Edition](https://archive.org/details/beospe), 2000, for PCs. Whether it still writes this form was not checked

None of them was opened for this page.

## Related formats

None known.

## Technical specification

From the source of the datatype. No second reader was found. High byte first. The header is six numbers of 4 bytes:

| Position | Meaning |
|---|---|
| 0 | left edge |
| 4 | top edge |
| 8 | right edge |
| 12 | bottom edge |
| 16 | colour space: 4 = 8 bits per pixel, 8 = 32 bits per pixel |
| 20 | bytes of pixel data |

The right and bottom edges belong to the picture, so the width is right − left + 1 and the height is bottom − top + 1.

The pixels follow at position 24. With 8 bits, each row is filled up to a multiple of 4 bytes. The palette is the fixed one of the system and is not in the file. The source of the datatype lists it. With 32 bits, a pixel is blue, green, red and one more byte.

## Open questions and notes

None recorded yet.

## Sources

- [Be datatype 43.1](https://aminet.net/util/dtype/Be_DataType.readme)
