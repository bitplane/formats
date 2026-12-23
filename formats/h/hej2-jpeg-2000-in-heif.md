---
id: hej2-jpeg-2000-in-heif
name: "HEJ2 / JPEG 2000 in HEIF"
also_known_as: []
kinds: ["raster", "animation"]
extensions: ["hej2", "hsj2"]
mime_types: ["image/hej2k", "image/hsj2"]
platforms: []
developers: ["Joint Photographic Experts Group"]
first_released: "2019"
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

| Kind | Extension | MIME type |
|---|---|---|
| one picture | `.hej2` | `image/hej2k` |
| a sequence | `.hsj2` | `image/hsj2`, now marked obsolete |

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

- Date: <https://www.iana.org/assignments/media-types/image/hsj2> (names ITU-T T.815 of June 2019 and ISO/IEC 15444-16:2019)
- <https://www.itu.int/dms_pubrec/itu-t/rec/t/T-REC-T.815-202106-S!!SUM-HTM-E.htm>
- <https://raw.githubusercontent.com/strukturag/libheif/master/README.md>
- [libheif](https://github.com/strukturag/libheif)
- [IANA: image/hej2k](https://www.iana.org/assignments/media-types/image/hej2k)
- [IANA: image/hsj2](https://www.iana.org/assignments/media-types/image/hsj2)
