---
id: cosmos-washu
name: "COSMOS WashU image"
also_known_as: ["WASHU header image", "WU image"]
kinds: ["raster", "scientific or geospatial"]
extensions: ["wu"]
mime_types: []
platforms: ["Linux", "Windows", "macOS"]
developers: ["University of Memphis"]
first_released: "<=2007"
date_basis: "sourced limit: the date of the oldest description"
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

# COSMOS WashU image

Three-dimensional microscope pictures of COSMOS, a program of the University of Memphis that removes blur. A file is a header of 1024 bytes and then plain pixel data, one layer after another. The header is based on [MRC](../m/mrc-medical-research-council.md), with some fields used in another way.

## How to recognise it

The number 1234 at offset 152 as a 4-byte integer (`D2 04 00 00` or `00 00 04 D2`), in a file that otherwise looks like MRC. The order of its bytes also gives the byte order of the file.

## Versions and variants

Version 0.9.6 of the program began to use one of MRC's tilt fields for the aperture and the first wavelength field for the wavelength, as notes in the source say.

## What opens it

| Program | What it does |
|---|---|
| COSMOS | shows and converts them; COSM Tools adds and removes the header |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Source code of COSMOS](https://www.memphis.edu/cirl/download/cosm_source_base2.zip), under the GNU GPL: `util/wu/wuHeader.h` has every field, `wuHeader.cxx` reads the header and `vtkWUReader.cxx` shows the picture.
- [COSMOS User Manual](https://www.memphis.edu/cirl/download/cosmos_manual.pdf): how the tools use the header.

## Samples

None recorded yet.

## Original software

- [COSMOS](https://www.memphis.edu/cirl/cosmos/index.php), from the makers, for Windows, macOS and Linux.

## Related formats

- [MRC (Medical Research Council)](../m/mrc-medical-research-council.md), the format that the header comes from.

## Technical specification

All fields have 4 bytes unless the table says otherwise. The byte order is that of the computer that wrote the file. If the number at offset 152 reads as 1234 with its bytes exchanged, the header and the pixels must both be turned round. With any other number COSMOS refuses the file.

| Offset | Meaning |
| --- | --- |
| 0, 4, 8 | columns, rows, layers; at most 10,000 each |
| 12 | type of the pixels |
| 16 to 24 | first column, row and layer |
| 28 to 36 | number of steps in x, y and z |
| 40 to 48 | size in x, y and z, floating point; COSMOS uses the first as the distance between pixels |
| 52 to 60 | angles, floating point |
| 64 to 72 | which axis is which |
| 76, 80, 84 | lowest, highest and mean value, floating point |
| 88, 92 | space group, bytes of symmetry data |
| 96 to 148 | free numbers; the first is a mark for changed data |
| 152 | 1234 |
| 156 | size of a footer |
| 160 to 171 | type of data, type of lens and two unknown numbers, 2 bytes each; one unknown number of 4 bytes |
| 172 to 188 | tilt, five floating point numbers |
| 192 | numerical aperture, floating point |
| 196 to 204 | three wavelengths, whole numbers; COSMOS uses the first |
| 208 to 216 | origin x, y and z, floating point |
| 220 | number of text lines in use |
| 224 | ten text lines of 80 characters |

| Type | Pixels |
| --- | --- |
| 0 | 8 bits |
| 1 | 16 bits, signed |
| 2 | floating point, 4 bytes |
| 3 | floating point, 8 bytes |
| 4 | 16 bits, unsigned |
| 5 | whole numbers, 4 bytes |
| 6 | `long double`, whose size depends on the computer |

Types 3 to 6 differ from MRC. The pixels follow at offset 1024 without packing: columns first, then rows, then layers. A flat picture has one layer. A series is stored as numbered files, such as `Image0.wu`.

## Open questions and notes

- COSMOS doesn't use most of the fields taken from MRC.
- The reader ignores the footer.

## Sources

- Date: the year in the copyright line of the source code.
- [Source code of COSMOS](https://www.memphis.edu/cirl/download/cosm_source_base2.zip)
- [COSMOS User Manual](https://www.memphis.edu/cirl/download/cosmos_manual.pdf)
