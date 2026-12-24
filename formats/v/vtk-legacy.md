---
id: vtk-legacy
name: "VTK legacy file"
also_known_as: ["VTK", "simple legacy format"]
kinds: ["scientific or geospatial", "3D model or scene"]
extensions: ["vtk"]
mime_types: []
platforms: ["Unix", "Linux", "Windows", "macOS"]
developers: ["Kitware"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples"]
---

# VTK legacy file

The older of the two file formats of the Visualization Toolkit (VTK), an open library for drawing scientific data. A file holds one data set: a picture or a block of voxels, a curved grid, a surface or a mesh of cells, with any number of values at its points and cells. It is plain text, with an option to store the numbers in binary, and easy to write from any program. [VTK XML files (VTI, VTP, VTU and others)](../v/vtk-xml.md) is the newer one.

## How to recognise it

The first line is `# vtk DataFile Version` and a number such as `3.0`. The third line is `ASCII` or `BINARY`, the fourth starts with `DATASET`.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| 1.0 | the distance between points is called `ASPECT_RATIO` | VTK's documentation |
| 3.0 | called the current version in the documentation | VTK's documentation |
| 4.2 | the older of the two versions VTK can write today | vtkDataWriter |
| 5.1 | lists of cells are stored as two arrays, `OFFSETS` and `CONNECTIVITY`; what VTK writes unless told otherwise | vtkDataWriter |

## What opens it

| Program | What it does |
|---|---|
| VTK | reads and writes it; ParaView and other programs are built on this library |
| meshio | a Python library, reads and writes versions 4.2 and 5.1 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [VTK, "VTK Legacy File Format"](https://docs.vtk.org/en/latest/vtk_file_formats/vtk_legacy_file_format.html), also [as source text](https://github.com/Kitware/VTK/blob/4008e8f6c3d9257c953479ec0c75bf230eeb8750/Documentation/docs/vtk_file_formats/vtk_legacy_file_format.md): the whole format with examples, without the changes of version 5
- [VTK, `vtkDataReader.cxx`](https://github.com/Kitware/VTK/blob/4008e8f6c3d9257c953479ec0c75bf230eeb8750/IO/Legacy/vtkDataReader.cxx) and [`vtkDataWriter.cxx`](https://github.com/Kitware/VTK/blob/4008e8f6c3d9257c953479ec0c75bf230eeb8750/IO/Legacy/vtkDataWriter.cxx): the new list of cells, metadata and packed bits
- [VTK, `vtkCellType.h`](https://github.com/Kitware/VTK/blob/4008e8f6c3d9257c953479ec0c75bf230eeb8750/Common/DataModel/vtkCellType.h): the numbers of all kinds of cell
- [meshio, `_vtk_51.py`](https://github.com/nschloe/meshio/blob/b2ee99842e119901349fdeee06b5bf61e01f450a/src/meshio/vtk/_vtk_51.py): a separate reader for version 5.1

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [VTK XML files (VTI, VTP, VTU and others)](../v/vtk-xml.md): the newer format

## Technical specification

Five parts:

1. `# vtk DataFile Version x.y`
2. a title of at most 256 characters
3. `ASCII` or `BINARY`
4. `DATASET` and its kind, then the shape
5. values, after `POINT_DATA n` or `CELL_DATA n`

Capital and small letters in keywords mean the same. In binary files the keywords stay text. The numbers come right after the end of the line, **high byte first**.

**Kinds of data set**

| Kind | What follows |
|---|---|
| `STRUCTURED_POINTS` | `DIMENSIONS nx ny nz`, `ORIGIN x y z`, `SPACING sx sy sz`: a picture or block of voxels |
| `STRUCTURED_GRID` | `DIMENSIONS`, `POINTS n type` and the places of all points |
| `RECTILINEAR_GRID` | `DIMENSIONS`, then `X_COORDINATES`, `Y_COORDINATES`, `Z_COORDINATES` |
| `POLYDATA` | `POINTS`, then `VERTICES`, `LINES`, `POLYGONS` or `TRIANGLE_STRIPS` |
| `UNSTRUCTURED_GRID` | `POINTS`, `CELLS`, and `CELL_TYPES` with one number per cell |
| `FIELD` | only named arrays |

Points run along x first, then y, then z.

**Cells** up to version 4.2: `CELLS n size`, then for each cell the number of its points and the points themselves, counted from 0. From version 5.1: `CELLS a b`, then `OFFSETS type` with a numbers and `CONNECTIVITY type` with b numbers; cell i uses the points from offset i up to offset i + 1. Common kinds of cell are 1 point, 3 line, 5 triangle, 7 polygon, 8 pixel, 9 quadrilateral, 10 tetrahedron, 11 voxel, 12 hexahedron, 13 wedge and 14 pyramid. Curved kinds go up to 81.

**Values**

| Keyword | Content |
|---|---|
| `SCALARS name type n` | 1 to 4 numbers per point; the next line is `LOOKUP_TABLE` with a name, or `default` |
| `COLOR_SCALARS name n` | colours: 0 to 1 in text files, bytes in binary files |
| `LOOKUP_TABLE name size` | a palette of red, green, blue, opacity |
| `VECTORS`, `NORMALS` | 3 numbers per point |
| `TEXTURE_COORDINATES`, `TENSORS`, `FIELD` | places in a texture, 3 × 3 matrices, any named arrays |

The types are `bit`, `unsigned_char`, `char`, `unsigned_short`, `short`, `unsigned_int`, `int`, `unsigned_long`, `long`, `float` and `double`. Bits are packed eight to a byte, the first in the high bit. VTK's code also knows names of fixed size such as `vtktypeint64`. After an array there can be a `METADATA` block, which ends with an empty line.

## Open questions and notes

- Some computers write whole numbers with 4 bytes and others with 8. The documentation says that binary files can't be exchanged between them.
- The date of the first version isn't in the sources.

## Sources

- Date: no source
- [VTK, "VTK Legacy File Format"](https://docs.vtk.org/en/latest/vtk_file_formats/vtk_legacy_file_format.html)
- [as source text](https://github.com/Kitware/VTK/blob/4008e8f6c3d9257c953479ec0c75bf230eeb8750/Documentation/docs/vtk_file_formats/vtk_legacy_file_format.md)
- [VTK, `vtkDataReader.cxx`](https://github.com/Kitware/VTK/blob/4008e8f6c3d9257c953479ec0c75bf230eeb8750/IO/Legacy/vtkDataReader.cxx)
- [`vtkDataWriter.cxx`](https://github.com/Kitware/VTK/blob/4008e8f6c3d9257c953479ec0c75bf230eeb8750/IO/Legacy/vtkDataWriter.cxx)
- [VTK, `vtkCellType.h`](https://github.com/Kitware/VTK/blob/4008e8f6c3d9257c953479ec0c75bf230eeb8750/Common/DataModel/vtkCellType.h)
- [meshio, `_vtk_51.py`](https://github.com/nschloe/meshio/blob/b2ee99842e119901349fdeee06b5bf61e01f450a/src/meshio/vtk/_vtk_51.py)
