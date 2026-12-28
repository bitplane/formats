---
id: cimg
name: "CImg image"
also_known_as: []
kinds: ["raster"]
extensions: ["cimg", "cimgz"]
mime_types: []
platforms: ["cross-platform"]
developers: ["GREYC"]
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
needs: ["date", "samples", "MIME type"]
---

# CImg image

The own format of the CImg library for C++. A file holds one picture or a list of pictures. A picture can have any number of channels and also a depth, so it can be a volume. The pixels can be whole numbers or floating point.

## How to recognise it

The file starts with a line of text: the number of pictures, the type of the pixels and `little_endian` or `big_endian`, with spaces between them. The extension is `.cimg`, or `.cimgz` if the pixels are packed. There is no signature.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [CImg](https://github.com/GreycLab/CImg/blob/d2f3627a10e3b16aa461bf2dbafe3187b6ae133a/CImg.h) | the library itself (C++), which reads and writes the format |

## Documentation

- [`CImg.h`](https://github.com/GreycLab/CImg/blob/d2f3627a10e3b16aa461bf2dbafe3187b6ae133a/CImg.h): the functions `_load_cimg` and `_save_cimg` are the only full description

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

From the source of the library.

1. One line of text: `number type order`. The type is a name such as `float`, and the order is `little_endian` or `big_endian`.
2. For each picture a line `width height depth channels`. If the pixels are packed with zlib, ` #` and the packed length in bytes follow on the same line.
3. After the end of that line come the pixels, one channel after the other.

A picture in the list may be empty. Pictures of the type `bool` are stored as single bits.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [`CImg.h`](https://github.com/GreycLab/CImg/blob/d2f3627a10e3b16aa461bf2dbafe3187b6ae133a/CImg.h)
