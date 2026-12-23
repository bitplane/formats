---
id: jeol-tem-image
name: "JEOL TEM image"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["dat", "img", "par"]
mime_types: []
platforms: []
developers: ["JEOL"]
first_released: "~1995"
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

# JEOL TEM image

A greyscale picture from a JEOL transmission electron microscope. What is known here comes from the Bio-Formats reader.

## How to recognise it

Files begin with the ASCII letters `MG` or `IM`. A third kind has no signature: a `.dat` file of exactly 1,048,576 bytes (1024 × 1024). A `.par` file with the same name may sit beside the picture.

## Versions and variants

Bio-Formats knows three layouts: `MG`, `IM`, and bare pixels. It does not say which microscopes or programs made them.

## What opens it

| Program | What it does |
|---|---|
| Bio-Formats | decodes the picture: all three layouts, 8-bit grey only. Finds the `.par` file but does not read its contents |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bio-Formats: JEOL](https://bio-formats.readthedocs.io/en/stable/supported-formats.html), format table only. No document from JEOL was found.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Little-endian, one picture, 8 bits per pixel, no compression, as Bio-Formats reads it:

- `MG`: width and height are 32-bit numbers at offset `63C` hex; pixels start 540 bytes after them.
- `IM`: a 16-bit comment length follows the signature; pixels start 56 bytes after the comment. The width is always 1024, and the height comes from the file size.
- No signature: 1024 × 1024 pixels from the start of the file.

## Open questions and notes

- No date, manual or public sample was found.

## Sources

- Date: no source
- [Bio-Formats: `JEOLReader.java`](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/JEOLReader.java)
