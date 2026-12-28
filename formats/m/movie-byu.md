---
id: movie-byu
name: "MOVIE.BYU geometry"
also_known_as: ["BYU", "Movie BYU", "BYU surface"]
kinds: ["3D model or scene"]
extensions: ["byu", "g"]
mime_types: []
platforms: ["Unix"]
developers: ["Brigham Young University"]
first_released: "<=1984"
date_basis: "sourced limit: the year of a guide to the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software"]
---

# MOVIE.BYU geometry

MOVIE.BYU was a graphics package for finite element work from Brigham Young University. Its geometry file holds polygons, grouped into parts, as plain numbers. The format outlived the program: visualization and brain imaging software still reads it. Colours, displacements and texture coordinates go into separate files.

## How to recognise it

There is no mark. The file is text and starts with four whole numbers: parts, vertices, polygons and connectivity entries. After them come two numbers for each part. If the file has one part, these are 1 and the number of polygons.

## Versions and variants

| File | Contents |
|---|---|
| geometry | parts, coordinates, polygons |
| scalar | one number for each vertex |
| displacement | three numbers for each vertex |
| texture | two numbers for each vertex |

## What opens it

| Program | What it does |
|---|---|
| VTK | reads all four files. It has a writer too, which we didn't open. |
| 3D Slicer | reads `.byu` and `.g` as surfaces |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Movie BYU format, by Ken Chin-Purcell, edited by Paul Bourke](https://paulbourke.net/dataformats/moviebyu/), with a reader in C by Kalvin Quinkert
- [Reader in VTK](https://github.com/Kitware/VTK/blob/4008e8f6c3d9257c953479ec0c75bf230eeb8750/IO/Geometry/vtkBYUReader.cxx)
- [3D Slicer: supported data formats](https://slicer.readthedocs.io/en/latest/user_guide/data_loading_and_saving.html)
- [A Guide to MOVIE.BYU at DTNSRDC](https://archive.org/details/DTIC_ADA138942) (David Taylor Naval Ship Research and Development Center, 1984). It was not opened for this page

## Samples

None recorded yet.

## Original software

Not found. archive.org has [a guide to the program](https://archive.org/details/DTIC_ADA138942) of 1984 but not the program itself. No site of its maker was found.

## Related formats

None known.

## Technical specification

The numbers follow each other with white space between them. The original was written by FORTRAN in fixed columns: whole numbers as `10I8` (ten to a line, 8 characters each), other numbers as `6E12.5` (six to a line, 12 characters each). With numbers of eight digits, or with negative coordinates, no space is left between two columns, so a reader that only splits at spaces can fail.

| Part | Contents |
|---|---|
| 1 | four whole numbers: number of parts, of vertices, of polygons, of entries in the connectivity list |
| 2 | for each part: number of its first and of its last polygon |
| 3 | for each vertex: x, y, z |
| 4 | connectivity: for each polygon its vertex numbers, the last one with a minus sign |

Vertices and polygons are both counted from 1. A square on the first four vertices is therefore written `1 2 3 -4`.

VTK's reader finds the end of a polygon by the minus sign alone and doesn't check the number of entries.

## Open questions and notes

- Neither text says which way round the vertices of a polygon go, or which axis points up. 3D Slicer takes the coordinates as left, posterior, superior, the usual axes for a patient in medical imaging.

## Sources

- [Movie BYU format, by Ken Chin-Purcell, edited by Paul Bourke](https://paulbourke.net/dataformats/moviebyu/)
- [Reader in VTK](https://github.com/Kitware/VTK/blob/4008e8f6c3d9257c953479ec0c75bf230eeb8750/IO/Geometry/vtkBYUReader.cxx)
- [3D Slicer: supported data formats](https://slicer.readthedocs.io/en/latest/user_guide/data_loading_and_saving.html)
- Date: [guide to the program, 1984](https://archive.org/details/DTIC_ADA138942)
