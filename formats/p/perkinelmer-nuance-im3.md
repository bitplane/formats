---
id: perkinelmer-nuance-im3
name: "PerkinElmer Nuance IM3"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["im3"]
mime_types: []
platforms: []
developers: ["PerkinElmer"]
first_released: "~2006"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "versions", "samples"]
---

# PerkinElmer Nuance IM3

A microscope picture from PerkinElmer's Nuance cameras, which photograph the same view in many narrow bands of colour. Bio-Formats' author speaks of 63 bands in a file.

## How to recognise it

The first four bytes are the number 1985, little-endian: `C1 07 00 00`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Bio-Formats | reads the pictures; reads few of the settings; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bio-Formats: supported formats](https://bio-formats.readthedocs.io/en/stable/supported-formats.html)
- [Bio-Formats: `IM3Reader.java`](https://github.com/ome/bioformats/blob/develop/components/formats-bsd/src/loci/formats/in/IM3Reader.java): the layout is described in comments

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

After the number 1985 the file is a tree of named records: containers, whole numbers, floating-point numbers, text, yes/no values and pictures. A picture record gives width, height and number of bands, then 16-bit little-endian samples.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Bio-Formats: `IM3Reader.java`](https://github.com/ome/bioformats/blob/develop/components/formats-bsd/src/loci/formats/in/IM3Reader.java)
