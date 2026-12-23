---
id: matlab-mat-file-image
name: "MATLAB MAT-file image"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["mat"]
mime_types: []
platforms: []
developers: []
first_released: "~1990"
date_basis: "estimate, with a sourced limit of >=1984"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["mat5"]
opened_by: "library"
status: draft
needs: ["date", "versions", "specification"]
---

# MATLAB MAT-file image

No description yet.

## How to recognise it

Names other tools give it: `Matlab Level 5 MAT-File`, `Matlab v5 mat-file`, `Matlab MAT-File`, `image/mat5`, `Format: MatLab`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads and writes |
| ImageMagick (via dexvert) | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://en.wikipedia.org/wiki/MATLAB>

## Samples

- [dexvert samples: mat5](https://sembiance.com/fileFormatSamples/image/mat5/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- reads version 4 and 5 matrices of two to four dimensions
- version 7.3 files are HDF5 and are not handled

## Sources

- Date: <https://en.wikipedia.org/wiki/MATLAB>
- [dexvert: `src/format/image/mat5.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/mat5.js)
- [im: `coders/mat.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/mat.c)
