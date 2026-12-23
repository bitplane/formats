---
id: renderman-zfile
name: "RenderMan zfile"
also_known_as: []
kinds: ["raster"]
extensions: ["z", "zfile"]
mime_types: []
platforms: []
developers: ["Pixar"]
first_released: "~1990"
date_basis: "estimate, with a sourced limit of >=1988"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "versions", "documentation", "samples"]
---

# RenderMan zfile

Depth pictures for RenderMan, Pixar's program for computing pictures of three-dimensional scenes. Each pixel says how far away the nearest object is. They are used for shadows.

## How to recognise it

Begins with `2F 08 67 AB`, or with `AB 67 08 2F` in the other byte order. The extension is `.zfile` or `.z`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| OpenImageIO | reads and writes, in both byte orders |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [zfile](https://openimageio.readthedocs.io/en/latest/builtinplugins.html), OpenImageIO: a short note

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Pixar picture](../p/pixar-picture.md): colour pictures from the same company

## Technical specification

From OpenImageIO's source. The header has the signature (4 bytes), the width and the height (2 bytes each), and two tables of 4×4 numbers that place the camera. Then comes one 4-byte floating point number for each pixel.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/RenderMan_Interface_Specification>
- [oiio: `src/zfile.imageio`](https://github.com/AcademySoftwareFoundation/OpenImageIO/blob/3aa2025971b79c644a14ff031d049bf1a44dbd5b/src/zfile.imageio)
