---
id: leica-lei
name: "Leica LEI"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["lei"]
mime_types: []
platforms: []
developers: ["Leica Microsystems"]
first_released: "<=2004"
date_basis: "sourced; Bio-Formats lists a specification from 17 February 2004 or earlier"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["versions", "samples"]
---

# Leica LEI

A microscope file by Leica, from its LCS software. The `.lei` file holds only the description; the pictures are in TIFF files next to it.

## How to recognise it

By the extension, and by the TIFF files beside it: Bio-Formats says every Leica TIFF of this kind has tag 33923. TrID has no definition.

## Versions and variants

No versions were found, except that Bio-Formats lists a specification called "beta 2.000".

## What opens it

| Program | What it does |
|---|---|
| [Bio-Formats](https://bio-formats.readthedocs.io/en/stable/formats/leica-lcs-lei.html) | reads the description and the TIFF pictures |
| Leica LCS Lite | free, according to Bio-Formats |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bio-Formats page](https://bio-formats.readthedocs.io/en/stable/formats/leica-lcs-lei.html). It says the Bio-Formats team has a specification but may not share it.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Leica LIF](../l/leica-lif.md): another microscope format from the same maker
- [TIFF](../t/tiff.md): holds the pixels

## Technical specification

From Bio-Formats' source: the `.lei` file is a list of numbered blocks, much like TIFF tags. Block 15 is about the picture files, 20 the dimensions, 30 the filters, 40 the times, 50 the scanner settings, 70 the colour tables and 80 the channels.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://bio-formats.readthedocs.io/en/stable/formats/leica-lcs-lei.html>
- [Bio-Formats: `LeicaReader.java`](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/LeicaReader.java)
