---
id: dosxyznrc-3ddose
name: "DOSXYZnrc 3ddose dose file"
also_known_as: ["3ddose", "bindos"]
kinds: ["scientific or geospatial"]
extensions: ["3ddose", "bindos"]
mime_types: []
platforms: []
developers: ["National Research Council of Canada"]
first_released: "<=2013"
date_basis: "\"last edited\" date printed in the DOSXYZnrc manual"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# DOSXYZnrc 3ddose dose file

DOSXYZnrc simulates how radiation deposits its dose in a block of voxels. A `.3ddose` file is the result: a text file with the grid, the dose in each voxel and its error. `.bindos` is a smaller binary form.

## How to recognise it

- `.3ddose` has no signature. It is plain text that starts with three whole numbers, the number of voxels in x, y and z, followed by the voxel boundaries as growing numbers.
- `.bindos` has none either: three 32-bit counts, then 32-bit floats.

## Versions and variants

- `.3ddose`: text, every voxel is written.
- `.bindos`: binary, only voxels with a dose.
- `.pardose`: binary parts of a job that ran on several processors. They are added up later into one of the other two.

## What opens it

| Program | What it does |
|---|---|
| [STATDOSE](https://github.com/nrc-cnrc/EGSnrc) | Part of the EGSnrc package. Plots and compares dose profiles |
| [SlicerRT](https://github.com/SlicerRt/SlicerRT) | Extension for 3D Slicer that loads `.3ddose` as a volume |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [DOSXYZnrc Users Manual, PIRS-794](https://github.com/nrc-cnrc/EGSnrc/blob/bd49a47aae3938f49f4100b8e018091861408b19/HEN_HOUSE/doc/src/pirs794-dosxyznrc/pirs794-dosxyznrc.tex), LaTeX source; the sections on the `.3ddose` and `.bindos` files give both layouts
- [vtkSlicerDosxyzNrc3dDoseFileReaderLogic.cxx](https://github.com/SlicerRt/SlicerRT/blob/8f58cc62f8672f0fadcd1fc18b387ae3a24c01d2/DosxyzNrc3dDoseFileReader/Logic/vtkSlicerDosxyzNrc3dDoseFileReaderLogic.cxx), SlicerRT's reader

## Samples

- The manual prints a complete small file of 4 x 4 x 4 voxels.

## Original software

- DOSXYZnrc, part of the EGSnrc package

## Related formats

- [DICOM](../d/dicom.md): treatment planning systems keep dose grids as DICOM RT Dose

## Technical specification

**.3ddose** is text; numbers are separated by blanks or line ends.

| Block | Content |
| --- | --- |
| 1 | Number of voxels nx, ny, nz |
| 2 | nx + 1 boundaries in x, in cm |
| 3 | ny + 1 boundaries in y |
| 4 | nz + 1 boundaries in z |
| 5 | nx x ny x nz dose values: x changes fastest, then y, then z |
| 6 | The same number of relative errors, in the same order |

The voxels need not have equal sizes. SlicerRT takes the first spacing for all and warns if others differ; it doesn't read block 6.

**.bindos** has no text. All integers and floats have 4 bytes; the manual doesn't state the byte order.

| Content | Type |
| --- | --- |
| nx, ny, nz | 3 integers |
| Boundaries in x, y, z, in cm | nx + 1, ny + 1 and nz + 1 floats |
| Number of voxels with a dose, n | integer |
| Number of index pairs, p | integer |
| p pairs: first voxel of a run, and the voxel after its last one | 2 x p integers |
| Doses of the n voxels | n floats |
| Errors of the n voxels | n floats |

The index of a voxel is `x + nx * y + nx * ny * z`, each counted from 0.

## Open questions and notes

- The manual's index formula for `.bindos` has a term that looks like a slip of the pen. The formula above is the only reading that fits the grid.
- No second reader of `.bindos` was looked at.

## Sources

- Date: [DOSXYZnrc Users Manual](https://github.com/nrc-cnrc/EGSnrc/blob/bd49a47aae3938f49f4100b8e018091861408b19/HEN_HOUSE/doc/src/pirs794-dosxyznrc/pirs794-dosxyznrc.tex)
- [vtkSlicerDosxyzNrc3dDoseFileReaderLogic.cxx](https://github.com/SlicerRt/SlicerRT/blob/8f58cc62f8672f0fadcd1fc18b387ae3a24c01d2/DosxyzNrc3dDoseFileReader/Logic/vtkSlicerDosxyzNrc3dDoseFileReaderLogic.cxx)
