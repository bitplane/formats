---
id: ensight-gold
name: "EnSight Gold and EnSight6 data"
also_known_as: ["EnSight case file", "EnSight6"]
kinds: ["scientific or geospatial", "3D model or scene"]
extensions: ["case", "geo", "vec", "scl"]
mime_types: []
platforms: []
developers: ["CEI"]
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
needs: ["date", "samples", "versions", "original software"]
---

# EnSight Gold and EnSight6 data

Results of simulations for the viewer EnSight: a grid of points and cells, with numbers such as pressure or speed at each. A small text file, the case file, names the other files, which hold the geometry and one quantity each.

## How to recognise it

A case file is text with the line `FORMAT` and below it `type: ensight gold` or `type: ensight`. A binary geometry file starts with `C Binary` or `Fortran Binary`. Files with quantities have no mark. Their first line is only a description.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| EnSight6 | One list of points for the whole model | EnSight 7 manual |
| EnSight Gold | Each part has its own points, and x, y and z are stored one after another; EnSight writes this form for all data from version 7 on | EnSight 7 manual |

## What opens it

| Program | What it does |
|---|---|
| EnSight | the original program |
| VTK, and programs built on it | reads both forms, as text and binary |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [EnSight 7 User Manual, chapter 11](https://vis.lbl.gov/archive/NERSC/Software/ensight/doc/OnlineHelp/UM-C11.pdf): all files of both forms, with examples.
- [VTK's reader for binary Gold files](https://github.com/Kitware/VTK/blob/6fee638d36e3c2a7eb9959998fcbeefef85ca144/IO/EnSight/vtkEnSightGoldBinaryReader.cxx), [for text](https://github.com/Kitware/VTK/blob/6fee638d36e3c2a7eb9959998fcbeefef85ca144/IO/EnSight/vtkEnSightGoldReader.cxx), and [the shared part](https://github.com/Kitware/VTK/blob/6fee638d36e3c2a7eb9959998fcbeefef85ca144/IO/EnSight/vtkGenericEnSightReader.cxx): also how to find the byte order.

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for EnSight and had only a manual. The maker's old address, ensight.com, gave no useful page.

## Related formats

- [VTK legacy file](../v/vtk-legacy.md), another format for grids with values.

## Technical specification

**Case file.** Text with lines of up to 79 characters. `#` starts a comment. The sections are:

| Section | Holds |
| --- | --- |
| `FORMAT` | the type |
| `GEOMETRY` | names of the files: `model`, `measured`, `match`, `boundary` |
| `VARIABLE` | one line for each quantity: its kind, a description of up to 19 characters, the file |
| `TIME` | steps of time |
| `FILE` | several steps in one file |
| `MATERIAL` | which materials the cells consist of |

Constants hold for the whole case (`per case`). Scalars, vectors, symmetric and asymmetric tensors, and complex scalars and vectors are given for the points (`per node`) or for the cells (`per element`). `*` in a file name stands for the number of the time step.

**Geometry, Gold, binary.** Every text has exactly 80 bytes, whole numbers and floating point numbers have 4. The order:

1. `C Binary`, two lines of description.
2. `node id` and `element id`, each with `off`, `given`, `assign` or `ignore`.
3. Perhaps `extents` and six numbers: lowest and highest x, then y, then z.
4. The parts. Each has `part`, its number, a description, and then points and cells or a block.

Points and cells: `coordinates`, the number of points, their ids, then all x, all y, all z. After that, for each kind of cell: its name, the number of cells, their ids, and the numbers of the points of each cell. The ids are there if the line at the top says `given` or `ignore`. They are only labels: a cell names its points by their place in the part, counted from 1.

The names of the kinds are `point`, `bar2`, `bar3`, `tria3`, `tria6`, `quad4`, `quad8`, `tetra4`, `tetra10`, `pyramid5`, `pyramid13`, `penta6`, `penta15`, `hexa8`, `hexa20`, `nsided` and `nfaced`. The number is the number of points. For `nsided` (polygons) a list with the number of points of each cell comes before the points. For `nfaced` (bodies with any faces) there are two such lists: the faces of each cell, and the points of each face. `g_` before a name marks ghost cells, which help with calculations and aren't shown.

Block: `block`, perhaps with `rectilinear` or `uniform`, `iblanked`, `with_ghost` or `range`, then the three sizes i, j, k. With `range`, six more numbers follow: the first and last i, j and k that the file really holds, counted from 1. A curved block lists all x, y and z. A rectilinear one has three lists, one for each direction. A uniform one has a start and a step, three numbers each. After that, `iblanked` adds one whole number for each point (0 outside the model, 1 inside, anything else on an edge), and `with_ghost` one for each cell (0 for a normal cell). i runs fastest, then j, then k.

**Text and Fortran forms.** The text form has the same order, with whole numbers 10 characters wide and other numbers as 12.5 with an exponent. In the Fortran form every record has its length before and after it.

**Quantities.** One line of description, then for each part: `part`, its number, `coordinates`, `block` or the name of a kind of cell, and the numbers. A vector lists all x, then all y, then all z. The six parts of a symmetric tensor come as 11, 22, 33, 12, 13, 23, the nine of an asymmetric one row by row.

**EnSight6.** After the two descriptions and the two id lines comes `coordinates` with one list of all points, each as x, y, z, in the text form after its id. The parts follow. Their cells name the points by id if ids are given, else by place in the list. In the text form whole numbers are 8 characters wide.

**Byte order.** The file doesn't state it. VTK looks at the first part number, which makes sense only one way round, and in Fortran files at the length 80 of the first record.

## Open questions and notes

- The endings are habits. The case file gives the real names.
- The manual also describes measured data (particles), rigid bodies and complex numbers, which aren't covered here.

## Sources

- Date: no source
- [EnSight 7 User Manual, chapter 11](https://vis.lbl.gov/archive/NERSC/Software/ensight/doc/OnlineHelp/UM-C11.pdf)
- [VTK's reader for binary Gold files](https://github.com/Kitware/VTK/blob/6fee638d36e3c2a7eb9959998fcbeefef85ca144/IO/EnSight/vtkEnSightGoldBinaryReader.cxx)
- [for text](https://github.com/Kitware/VTK/blob/6fee638d36e3c2a7eb9959998fcbeefef85ca144/IO/EnSight/vtkEnSightGoldReader.cxx)
- [the shared part](https://github.com/Kitware/VTK/blob/6fee638d36e3c2a7eb9959998fcbeefef85ca144/IO/EnSight/vtkGenericEnSightReader.cxx)
