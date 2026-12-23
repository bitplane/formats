---
id: ecat7-pet-volume
name: "ECAT7 PET volume"
also_known_as: []
kinds: ["raster"]
extensions: ["v"]
mime_types: []
platforms: []
developers: []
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
needs: ["date", "samples"]
---

# ECAT7 PET volume

ECAT is a format for medical scans from PET scanners. Version 7 files hold a series of picture stacks taken over time.

## How to recognise it

Extension `.v`. Files begin with `MATRIX70v`, `MATRIX71v` or `MATRIX72v` (Bio-Formats).

## Versions and variants

Bio-Formats looks for `MATRIX72v` when it recognises a file, and accepts 70, 71 and 72 when it reads one.

## What opens it

| Program | What it does |
|---|---|
| Bio-Formats | reads 16-bit pixels; other data types are refused |
| NiBabel (Python) | reads; also has code for writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NiBabel: ecat](https://nipy.org/nibabel/reference/nibabel.ecat.html): describes the parts of the file. It says that there is very little documentation of the format, and that its comments come partly from trial and error

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From NiBabel: the file is made of 512-byte blocks. A main header is followed by a list of frames, which gives the first and last block of each one. Each frame has a header of its own, then its pixels.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Bio-Formats: `Ecat7Reader.java`](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/Ecat7Reader.java)
- [NiBabel: ecat](https://nipy.org/nibabel/reference/nibabel.ecat.html)
