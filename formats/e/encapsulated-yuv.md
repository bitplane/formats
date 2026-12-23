---
id: encapsulated-yuv
name: "Encapsulated YUV (Berkeley MPEG EYUV)"
also_known_as: []
kinds: ["raster"]
extensions: ["yuv"]
mime_types: []
platforms: []
developers: ["University of California, Berkeley"]
first_released: "~1993"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "specification", "samples"]
---

# Encapsulated YUV (Berkeley MPEG EYUV)

The colour picture format of the Berkeley MPEG encoder. A file is raw brightness and colour values with no header.

## How to recognise it

Extension `.yuv`. There is no signature, and the size of the picture must be known.

## Versions and variants

None were found. It is not the same as Abekas YUV, which uses the same extension.

## What opens it

| Program | What it does |
|---|---|
| Netpbm `eyuvtoppm` | converts to PPM; width and height must be given, and be even |
| Netpbm `ppmtoeyuv` | writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Netpbm: eyuvtoppm](https://netpbm.sourceforge.net/doc/eyuvtoppm.html)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Netpbm: eyuvtoppm](https://netpbm.sourceforge.net/doc/eyuvtoppm.html)
