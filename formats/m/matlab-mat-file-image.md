---
id: matlab-mat-file-image
name: "MATLAB MAT-file image"
also_known_as: ["MAT-file"]
kinds: ["scientific or geospatial"]
extensions: ["mat"]
mime_types: []
platforms: []
developers: ["MathWorks"]
first_released: "~1990"
date_basis: "estimate, with a sourced limit of >=1984"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["mat5"]
opened_by: "library"
status: researched
needs: ["date"]
---

# MATLAB MAT-file image

MATLAB's own file format for numbers. It is not a picture format, but a table of numbers in it can be a picture, and ImageMagick treats it as one.

## How to recognise it

Version 5 to 7 files begin with the text `MATLAB 5.0 MAT-file`. Version 4 files have no signature. Version 7.3 files are [HDF5](../h/hdf5.md) files. The extension is `.mat`.

Names other tools give it: `Matlab Level 5 MAT-File`, `Matlab v5 mat-file`, `Matlab MAT-File`, `image/mat5`, `Format: MatLab`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Version 4 | not found | Tables with two directions only | [MathWorks](https://www.mathworks.com/help/matlab/import_export/mat-file-versions.html) |
| Version 6 | MATLAB 5 | New layout ("Level 5"), any number of directions | [MathWorks](https://www.mathworks.com/help/matlab/import_export/mat-file-versions.html) |
| Version 7 | MATLAB 7.0 (R14) | Packed data and Unicode text | [MathWorks](https://www.mathworks.com/help/matlab/import_export/mat-file-versions.html) |
| Version 7.3 | MATLAB R2006b | Based on HDF5; very large tables | [MathWorks](https://www.mathworks.com/help/matlab/import_export/mat-file-versions.html) |

## What opens it

| Program | What it does |
|---|---|
| MATLAB | the original program |
| ImageMagick | reads version 4 to 7 tables with two to four directions, and writes. It does not read version 7.3 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [MAT file versions](https://www.mathworks.com/help/matlab/import_export/mat-file-versions.html), by MathWorks
- [Library of Congress: MAT-File Level 5](https://www.loc.gov/preservation/digital/formats/fdd/fdd000440.shtml), with a link to MathWorks' full specification

## Samples

- [dexvert samples: mat5](https://sembiance.com/fileFormatSamples/image/mat5/)

## Original software

None recorded yet.

## Related formats

- [HDF5](../h/hdf5.md): the base of version 7.3

## Technical specification

For Level 5 (versions 6 and 7). The header is 128 bytes: a text, then the version and the byte order. After it come data elements, each with an 8-byte tag that gives its type and length. A table is an element that contains others: its size, its name and its numbers. In version 7 an element can be packed.

## Open questions and notes

- reads version 4 and 5 matrices of two to four dimensions
- version 7.3 files are HDF5 and are not handled

## Sources

- [dexvert: `src/format/image/mat5.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/mat5.js)
- [im: `coders/mat.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/mat.c)
- [MathWorks: MAT file versions](https://www.mathworks.com/help/matlab/import_export/mat-file-versions.html)
- <https://www.loc.gov/preservation/digital/formats/fdd/fdd000440.shtml>
- Date: <https://en.wikipedia.org/wiki/MATLAB>
- [TrID definitions](https://mark0.net/soft-trid-deflist.html)
