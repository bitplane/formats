---
id: ivision-ipm
name: "IVision IPM"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["ipm"]
mime_types: []
platforms: []
developers: []
first_released: "~2000"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# IVision IPM

IPM is the format of iVision, a program for microscope pictures.

## How to recognise it

Extension `.ipm`. Files begin with a version number in text (Bio-Formats).

## Versions and variants

None were compared.

## What opens it

| Program | What it does |
|---|---|
| Bio-Formats (Java) | reads the pixels; refuses 16-bit colour and square-root files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bio-Formats: supported formats](https://bio-formats.readthedocs.io/en/stable/supported-formats.html)

## Samples

None recorded yet.

## Original software

None found yet.

## Related formats

None recorded yet.

## Technical specification

From Bio-Formats: a 4-letter version, the type of the numbers, the width and height (4 bytes each) and the number of pictures. The plain pixels follow. Notes in XML are at the end.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Bio-Formats: IvisionReader.java](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/IvisionReader.java)
