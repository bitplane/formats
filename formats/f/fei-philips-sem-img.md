---
id: fei-philips-sem-img
name: "FEI / Philips SEM IMG"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["img"]
mime_types: []
platforms: []
developers: ["FEI", "Philips"]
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
needs: ["date", "samples", "original software"]
---

# FEI / Philips SEM IMG

Pictures from scanning electron microscopes made by FEI and Philips. They are in 256 shades of grey.

## How to recognise it

Extension `.img`. Files begin with `XL` (Bio-Formats).

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| Bio-Formats | decodes the picture; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

Not found. The program of the microscope writes the files. The titles of archive.org were searched for "Quanta", "xT microscope" and "FEI Company", for programs only.

## Related formats

None recorded yet.

## Technical specification

From Bio-Formats: little-endian. The width is at offset 514, and includes 112 columns that are not part of the picture. The height and the size of the header follow. The pixels are one byte each, not packed. The lines come in four passes (every fourth line), and in each line the even columns come before the odd ones.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- <https://raw.githubusercontent.com/ome/bioformats/develop/components/formats-gpl/src/loci/formats/in/FEIReader.java>
- [Bio-Formats: `FEIReader.java`](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/FEIReader.java)
