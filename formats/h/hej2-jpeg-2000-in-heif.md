---
id: hej2-jpeg-2000-in-heif
name: "HEJ2 / JPEG 2000 in HEIF"
also_known_as: []
kinds: ["raster"]
extensions: ["hej2"]
mime_types: []
platforms: []
developers: []
first_released: "<=2021"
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

# HEJ2 / JPEG 2000 in HEIF

HEJ2 is a HEIF file in which the pictures are packed with JPEG 2000.

## How to recognise it

Extension `.hej2`. See [HEIF](../h/heif.md) for the signature.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| libheif | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ITU-T T.815](https://itu.int/ITU-T/recommendations/rec.aspx?id=13913): the standard

## Samples

None recorded yet.

## Original software

- [libheif](https://github.com/strukturag/libheif), open source; writes the format

## Related formats

- [HEIF](../h/heif.md): the container
- [JPEG 2000 codestream](../j/jpeg-2000-codestream.md): the picture data

## Technical specification

A HEIF container with JPEG 2000 data. See the standard, [HEIF](../h/heif.md) and [JPEG 2000 codestream](../j/jpeg-2000-codestream.md).

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://www.itu.int/dms_pubrec/itu-t/rec/t/T-REC-T.815-202106-S!!SUM-HTM-E.htm>
- <https://raw.githubusercontent.com/strukturag/libheif/master/README.md>
- [libheif](https://github.com/strukturag/libheif)
