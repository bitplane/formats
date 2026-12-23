---
id: openexr-deep-multipart
name: "OpenEXR deep / multipart (v2)"
also_known_as: []
kinds: ["raster"]
extensions: ["exr"]
mime_types: []
platforms: []
developers: ["Industrial Light & Magic"]
first_released: "2013"
date_basis: "sourced"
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

# OpenEXR deep / multipart (v2)

Additions to [OpenEXR](../o/openexr.md) that came with version 2.0 of its library, in April 2013. "Deep" pictures can have several values at different depths for one pixel, and "multipart" files hold several pictures.

## How to recognise it

Begins with `76 2F 31 01`, like every OpenEXR file. The next four bytes are a little-endian number in which bit 11 stands for deep data and bit 12 for several parts.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| OpenEXR 2.0 | April 2013 | Deep data and several parts | [Wikipedia](https://en.wikipedia.org/wiki/OpenEXR) |

## What opens it

| Program | What it does |
|---|---|
| [OpenEXR](https://openexr.com/) (C, C++) | the owner's own library; reads and writes |
| OpenImageIO | reads deep parts, by line and by tile |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OpenEXR file layout](https://openexr.com/en/latest/OpenEXRFileLayout.html), OpenEXR: the specification

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [OpenEXR](../o/openexr.md): the format it belongs to

## Technical specification

A file with several parts has one header for each, and an empty header after the last. Every block of pixels then begins with the number of its part. In a deep part, each block also has a table that says how many values each pixel has.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/OpenEXR>
- [oiio: `src/openexr.imageio/exrinput.cpp`](https://github.com/AcademySoftwareFoundation/OpenImageIO/blob/3aa2025971b79c644a14ff031d049bf1a44dbd5b/src/openexr.imageio/exrinput.cpp)
- <https://openexr.com/en/latest/OpenEXRFileLayout.html>
