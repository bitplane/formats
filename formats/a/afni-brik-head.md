---
id: afni-brik-head
name: "AFNI BRIK / HEAD"
also_known_as: ["BRIK/HEAD"]
kinds: ["scientific or geospatial"]
extensions: ["BRIK", "HEAD"]
mime_types: []
platforms: []
developers: ["Robert W. Cox", "Medical College of Wisconsin", "National Institute of Mental Health"]
first_released: "1994"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# AFNI BRIK / HEAD

Brain scan data from AFNI, a free program for studying functional MRI. A dataset is two files with the same name: `.HEAD`, a text file that describes the scan, and `.BRIK`, the raw values.

## How to recognise it

The header is text and starts with a blank line and `type = string-attribute` or another attribute type (TrID, 60 files). The `.BRIK` file has no signature.

## Versions and variants

AFNI's own notes say the header has not changed since it was designed in 1994. New attributes have been added; readers ignore those they don't know.

## What opens it

| Program | What it does |
|---|---|
| AFNI (open source) | the original program; `3dAttribute` prints values from the header |
| NiBabel (Python) | reads the pair, also with the `.BRIK` compressed by gzip |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [AFNI: attributes in the dataset header](https://afni.nimh.nih.gov/pub/dist/doc/program_help/README.attributes.html)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From AFNI's notes. The header is a list of attributes. Each has three lines, `type =`, `name =` and `count =`, and then the values. Text values start with `'`, and zero bytes in them are written as `~`.

Two attributes must be present to find the data: `DATASET_RANK` gives the number of volumes and `DATASET_DIMENSIONS` the size in x, y and z. `BRICK_TYPES` names the number type of each volume and `BYTEORDER_STRING` the byte order. The `.BRIK` file is the values alone, with x changing fastest, then y, then z.

## Open questions and notes

None recorded yet.

## Sources

- Date: [AFNI: README.attributes](https://afni.nimh.nih.gov/pub/dist/doc/program_help/README.attributes.html) (the header was designed in 1994)
- <https://nipy.org/nibabel/reference/nibabel.brikhead.html>
- [AFNI: README.attributes](https://afni.nimh.nih.gov/pub/dist/doc/program_help/README.attributes.html)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `HEAD AFNI medical metadata`
