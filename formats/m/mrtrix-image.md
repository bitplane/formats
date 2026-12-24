---
id: mrtrix-image
name: "MRtrix image"
also_known_as: ["MIF", "MIH"]
kinds: ["raster", "scientific or geospatial"]
extensions: ["mif", "mih", "mif.gz"]
mime_types: []
platforms: ["Linux", "macOS", "Windows"]
developers: ["MRtrix"]
first_released: ""
date_basis: "no source"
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

# MRtrix image

The image format of MRtrix, a set of programs for diffusion MRI of the brain. A text header gives the size, the order of the voxels and the number type; the values follow in the same file (`.mif`) or lie in one or more other files (`.mih`). An image can have any number of axes.

## How to recognise it

The first line is `mrtrix image`. The header is plain text up to a line `END`.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| `.mif` | Header and values in one file | [MRtrix documentation](https://github.com/MRtrix3/mrtrix3/blob/926507185805a24dd898a881b4b58d7a06f9b6bf/docs/getting_started/image_data.rst) |
| `.mih` | Header only; the values lie in the files it names | [MRtrix documentation](https://github.com/MRtrix3/mrtrix3/blob/926507185805a24dd898a881b4b58d7a06f9b6bf/docs/getting_started/image_data.rst) |
| `.mif.gz` | A `.mif` file packed as a whole with gzip | [MRtrix documentation](https://github.com/MRtrix3/mrtrix3/blob/926507185805a24dd898a881b4b58d7a06f9b6bf/docs/getting_started/image_data.rst) |

## What opens it

| Program | What it does |
|---|---|
| [MRtrix3](https://github.com/MRtrix3/mrtrix3/blob/926507185805a24dd898a881b4b58d7a06f9b6bf/core/formats/mrtrix.cpp) | reads and writes it; its own program |
| [NiiVue](https://github.com/niivue/niivue/blob/63f1dbc2a89922ee51ee2964bbb94bb831f8a187/packages/niivue/src/nvimage/ImageReaders/mrtrix.ts) | shows `.mif` files in the browser. Its repository has a file for Claude (`CLAUDE.md`), and a few commits are marked as written with it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [MRtrix documentation: images and other data](https://github.com/MRtrix3/mrtrix3/blob/926507185805a24dd898a881b4b58d7a06f9b6bf/docs/getting_started/image_data.rst): the header, the layout, the data types and the scaling, by the makers.
- [Header reader and writer](https://github.com/MRtrix3/mrtrix3/blob/926507185805a24dd898a881b4b58d7a06f9b6bf/core/formats/mrtrix_utils.h) and [image handler](https://github.com/MRtrix3/mrtrix3/blob/926507185805a24dd898a881b4b58d7a06f9b6bf/core/formats/mrtrix.cpp): the source code of MRtrix3.

## Samples

None recorded yet.

## Original software

- [MRtrix3](https://github.com/MRtrix3/mrtrix3), free and with source.

## Related formats

- [NIfTI](../n/nifti.md) and [MINC MRI](../m/minc-mri.md), other image formats for brain scans.
- [NRRD](../n/nrrd.md), built the same way, with a text header and an attached or detached body.

## Technical specification

**Header.** Text lines `key: value`. Line ends of Unix and DOS are both read. The decimal point is `.` and lists are separated by commas. The header ends with `END`. Keys that a program doesn't know are kept or ignored.

| Key | Meaning |
| --- | --- |
| `dim` | Size along each axis, needed |
| `vox` | Distance between voxels along each axis, in mm for the axes of space, needed |
| `layout` | Order of the values in the file, needed |
| `datatype` | Number type, needed |
| `file` | Where the values are, needed |
| `transform` | Three lines of four numbers: the first three rows of a 4 × 4 matrix that places the image in space |
| `scaling` | `offset,scale`; the real value is offset + scale × stored value; without it 0 and 1 |
| `dw_scheme` | Table of the directions and strengths of the diffusion gradients |

**File.** `file: . 1234` means that the values start at byte 1,234 of the same file. In a `.mih`, `file: name 0` names another file and a start; there may be several such lines, and the values run on from one file to the next.

**Layout.** One signed number per axis, such as `+0,+1,+2` or `-0,-1,+2`. The number gives the rank of the axis: 0 is the axis whose neighbours lie next to each other in the file. The sign gives the direction: with `-` the values run from the far end of the axis to its start. `-0` and `+0` are different, so the sign must be read from the text.

**Data types.** `Bit`, `Int8`, `UInt8`, and with `LE` or `BE` at the end for the byte order `Int16`, `UInt16`, `Int32`, `UInt32`, `Float32`, `Float64`, `CFloat32` and `CFloat64` (complex: real part, then imaginary part). Without `LE` or `BE` the order of the computer that reads it is taken. Capital and small letters are equal. `Bit` stores eight voxels in a byte, the first in the highest bit, with no gap at the end of a row.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Reading of single bits in MRtrix3](https://github.com/MRtrix3/mrtrix3/blob/926507185805a24dd898a881b4b58d7a06f9b6bf/core/raw.h).
- [MRtrix documentation: images and other data](https://github.com/MRtrix3/mrtrix3/blob/926507185805a24dd898a881b4b58d7a06f9b6bf/docs/getting_started/image_data.rst)
- [Header reader and writer](https://github.com/MRtrix3/mrtrix3/blob/926507185805a24dd898a881b4b58d7a06f9b6bf/core/formats/mrtrix_utils.h)
- [image handler](https://github.com/MRtrix3/mrtrix3/blob/926507185805a24dd898a881b4b58d7a06f9b6bf/core/formats/mrtrix.cpp)
