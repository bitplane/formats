---
id: perkinelmer-densitometer-pds
name: "PerkinElmer Densitometer PDS"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["pds", "hdr", "img"]
mime_types: []
platforms: []
developers: ["PerkinElmer"]
first_released: "~1978"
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

# PerkinElmer Densitometer PDS

Scans from a PerkinElmer densitometer. Each scan is a text header file and a file of pixels.

## How to recognise it

The `.hdr` file begins with a space and the word `IDENTIFICATION`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Bio-Formats | reads a `.hdr` file with the `.img` file of the same name; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bio-Formats: Perkin Elmer Densitometer](https://bio-formats.readthedocs.io/en/stable/formats/perkin-elmer-densitometer.html). It asks for an official specification, so none is known to its authors.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None. NASA's [PDS](../p/pds.md) shares only the name.

## Technical specification

The header is text made of names and values, among them `NXP` and `NYP` (the size), `XPOS` and `YPOS`, `SIGNX` and `SIGNY` (the direction of the scan) and `FILE REC LEN` (the record length). The pixels are 16-bit and uncompressed; rows are padded to whole records, and either axis can run backwards.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Bio-Formats: `PDSReader.java`](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/PDSReader.java)
