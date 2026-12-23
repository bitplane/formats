---
id: gatan-digital-micrograph-2
name: "Gatan Digital Micrograph 2"
also_known_as: ["DM2"]
kinds: ["scientific or geospatial"]
extensions: ["dm2"]
mime_types: []
platforms: []
developers: ["Gatan"]
first_released: "~1992"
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

# Gatan Digital Micrograph 2

An older file format of DigitalMicrograph, a program by Gatan for cameras on electron microscopes. The later versions are called DM3 and DM4.

## How to recognise it

Extension `.dm2`. Files begin with `00 3D 00 00` (Bio-Formats).

## Versions and variants

None were found within DM2.

## What opens it

| Program | What it does |
|---|---|
| Bio-Formats (Java) | reads the pixels and some notes about the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bio-Formats: supported formats](https://bio-formats.readthedocs.io/en/stable/supported-formats.html)

## Samples

None recorded yet.

## Original software

- DigitalMicrograph, Gatan; no copy of an old version was found

## Related formats

None recorded yet.

## Technical specification

From Bio-Formats: big-endian. Width, height, the number of bytes per pixel and whether the numbers can be negative are at offset 16. The pixels follow from offset 24, without packing. Notes about the picture come after them.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Bio-Formats: `GatanDM2Reader.java`](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/GatanDM2Reader.java)
