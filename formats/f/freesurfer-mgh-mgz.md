---
id: freesurfer-mgh-mgz
name: "FreeSurfer MGH / MGZ"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["mgh", "mgz"]
mime_types: []
platforms: []
developers: ["Massachusetts General Hospital"]
first_released: "~1999"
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

# FreeSurfer MGH / MGZ

The format of FreeSurfer, a program for studying brain scans, by Massachusetts General Hospital. It holds a whole 3D scan, or several. `.mgz` files are `.mgh` files packed with gzip.

## How to recognise it

Extension `.mgh`, `.mgz` or `.mgh.gz`.

## Versions and variants

The first number in the header is a version. Only one was found.

## What opens it

| Program | What it does |
|---|---|
| FreeSurfer | original program: reads and writes |
| NiBabel (Python) | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [MGH/MGZ Volume Format](https://surfer.nmr.mgh.harvard.edu/fswiki/FsTutorial/MghFormat), FreeSurfer: full description, called informal
- [NiBabel: freesurfer](https://nipy.org/nibabel/reference/nibabel.freesurfer.html)

## Samples

None recorded yet.

## Original software

- [FreeSurfer](https://surfer.nmr.mgh.harvard.edu/), free

## Related formats

None recorded yet.

## Technical specification

Big-endian. A header with the size, the kind of numbers and the position of the scan in space, then the values without packing.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- <https://nipy.org/nibabel/reference/nibabel.freesurfer.html>
- [FreeSurfer: MGH/MGZ Volume Format](https://surfer.nmr.mgh.harvard.edu/fswiki/FsTutorial/MghFormat)
