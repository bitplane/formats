---
id: unisoku-stm
name: "Unisoku STM"
also_known_as: ["Unisoku SPM"]
kinds: ["scientific or geospatial"]
extensions: ["dat", "hdr"]
mime_types: []
platforms: []
developers: ["Unisoku"]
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
needs: ["date", "versions", "documentation", "samples"]
---

# Unisoku STM

Measurements of very small surfaces from the microscopes of Unisoku, a Japanese company. They scan a surface with a fine tip.

## How to recognise it

A measurement is two files with the same name: `.hdr` with text, and `.dat` with the values. The `.hdr` file begins with `:STM data`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Gwyddion | reads |
| Bio-Formats (Java) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [RHK Technology SPM](../r/rhk-technology-spm.md): files from another maker's microscopes

## Technical specification

From Bio-Formats' source. The `.hdr` file is made of pairs: a line that begins with `:` names something, and the lines after it give the value. `:data volume(x*y)` gives the width and height, `:ascii flag; data type` the kind of value, and `:x_data ->` and `:y_data ->` the scale.

The `.dat` file has only the values, little-endian. The number for the kind, halved, gives the bytes per value; an odd number means that values can be negative. Values of 4 bytes are floating point.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Gwyddion: file formats](http://gwyddion.net/documentation/user-guide-en/file-formats.html)
- [Bio-Formats: `UnisokuReader.java`](https://github.com/ome/bioformats/blob/06a96f3988b0c99b3846853006e34b5617c2b92b/components/formats-gpl/src/loci/formats/in/UnisokuReader.java)
