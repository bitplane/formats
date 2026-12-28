---
id: quickdraw-3d-3dmf
name: "QuickDraw 3D Metafile (3DMF)"
also_known_as: ["3DMF", "3D Metafile", "QuickDraw 3D object"]
kinds: ["3D model or scene"]
extensions: ["3dmf", "3dm", "3df", "qd3", "b3d", "t3d"]
mime_types: ["x-world/x-3dmf"]
platforms: ["Classic Mac OS", "Windows"]
developers: ["Apple"]
first_released: "1995"
date_basis: "sourced limit: the year in the example of Apple's format description"
registry_ids:
  just_solve: "3DMF"
  pronom: ["fmt/1049", "fmt/1050", "fmt/1203"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# QuickDraw 3D Metafile (3DMF)

3DMF is the file format of QuickDraw 3D, Apple's library for 3D graphics on the Mac and on Windows. A file can hold shapes, materials, textures, cameras and lights. There is a text form and a binary form with the same contents.

## How to recognise it

| Form | Start of the file |
|---|---|
| Binary | `3DMF`, then the length 16 |
| Binary, little-endian | `FMD3` |
| Text | `3DMetafile (` |

`.b3d` is used for binary files and `.t3d` for text files, but both endings also belong to other formats.

## Versions and variants

The binary header names one of three kinds: normal, stream (no references, can be read from start to end) and database (every shared object is listed in a table of contents).

## What opens it

| Program | What it does |
|---|---|
| Quesa | free library that reads the files and stands in for QuickDraw 3D |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [QuickDraw 3D metafile format, from Apple's documentation, on Paul Bourke's site](https://paulbourke.net/dataformats/qd3dformat/qd3d.html)
- [Quesa's reader for the structure of binary files](https://github.com/jwwalker/Quesa/blob/a7dccbffb150a7590b5dea035f256d07c3c201de/Development/Source/FileFormats/Readers/3DMF/E3FFR_3DMF_Bin.cpp)
- [Quesa's reader for shapes](https://github.com/jwwalker/Quesa/blob/a7dccbffb150a7590b5dea035f256d07c3c201de/Development/Source/FileFormats/Readers/3DMF/E3FFR_3DMF_Geometry.cpp)
- [Just Solve the File Format Problem: 3DMF](http://fileformats.archiveteam.org/wiki/3DMF)

## Samples

Quesa's source code has a folder of [example models](https://github.com/jwwalker/Quesa/tree/a7dccbffb150a7590b5dea035f256d07c3c201de/SDK/Examples/Support%20Files/Models/3DMF).

## Original software

- [StudioPro Blitz 1.75](https://archive.org/details/studiopro-blitz) (Power Macintosh, 1995) by Strata. Its text calls it the first product that fully supports QuickDraw 3D.
- [QuickDraw 3D Library for Macintosh Common Lisp](https://archive.org/details/mcl-qd3d) (1998), for programmers

QuickDraw 3D itself was not found as an item of its own on the Internet Archive.

## Related formats

None known.

## Technical specification

**Binary form.** The file is a row of objects. Each has a type of 4 letters, a 32-bit length and that many bytes of data. Numbers are big-endian, unless the file starts with `FMD3`.

First object:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `3DMF` |
| 4 | 4 | 16 |
| 8 | 2 | main version, 1 |
| 10 | 2 | second part of the version |
| 12 | 4 | kind: 0 normal, 1 stream, 2 database |
| 16 | 8 | position of the table of contents, 0 if there is none |

**Text form.** `3DMetafile ( 1 0 Normal toc> )` stands first. Every object is a name with its data in round brackets. A `#` starts a comment, and `name:` marks a place that others can refer to.

**Structure:**

| Type | Meaning |
|---|---|
| `cntr` | container: the first object inside is the main one, the others describe it |
| `bgng`, `endg` | begin and end of a group |
| `rfrn` | reference to an object in the table of contents, or with number 0 to another file |
| `toc ` | table of contents: position of the next table, two counters, type and length of the entries, their number, the entries |
| `type` | gives a number to a type of a program's own |

An entry of the table has a 32-bit number and a 64-bit position (type 0, 12 bytes). In entries of type 1, the type of the object follows (16 bytes).

**Shapes:**

| Type | Contents |
|---|---|
| `trng` | triangle: three points |
| `plyg`, `plyl` | polygon, line: count, points |
| `gpgn` | polygon with holes: number of outlines, then each as count and points |
| `trig` | grid of triangles: number of columns and rows, points |
| `mesh` | count and points; number of faces and of outlines; then for each a count and point numbers. A negative count marks a hole in the face before it. |
| `tmsh` | "TriMesh", see below |
| `box `, `cyln`, `cone`, `disk`, `elpd`, `tors` | origin and axes |
| `nrbc`, `nrbp` | curve and surface made of NURBS, with points of four numbers |

Points are three 32-bit floats. Point numbers start at 0.

**TriMesh**, from Quesa's reader: six 32-bit counts (triangles, their attributes, edges, their attributes, points, their attributes); three point numbers for each triangle; two point numbers and two triangle numbers for each edge; the points; a box around them. Point numbers take 1 byte if there are fewer than 256 points, 2 bytes below 65536, and otherwise 4. Triangle numbers follow the same rule. An edge with only one triangle has all bits set in place of the other.

**Attributes:**

| Type | Contents |
|---|---|
| `kdif` | colour: three floats, red, green, blue |
| `kspc`, `cspc` | colour and strength of highlights |
| `kxpr` | transparency as a colour |
| `nrml` | normal |
| `sruv`, `shuv` | texture position |
| `txsu`, `txpm` | texture, and its picture with width, height, bytes per row, bits per pixel, kind of pixel, order of bits and bytes |

Lists of attributes for faces, outlines and points are `fasl`, `gasl` and `vasl`. They give the number of objects and the numbers of those that have an attribute, or of those that have none.

**Transformations:** `mtrx` (16 floats), `trns`, `scal`, `rott` (axis 0 to 2 for x, y, z, and an angle in radians), `qtrn` (w first, then x, y, z).

There are also cameras, lights, styles and views.

## Open questions and notes

- Apple's text was written before the final version. It says that files of that time have version 0.8, and that the final version is 1.0.
- That text does not have `TriMesh`. We did not check the four letters of its type.
- The three PRONOM numbers come from the Just Solve wiki.

## Sources

- [QuickDraw 3D metafile format, from Apple's documentation, on Paul Bourke's site](https://paulbourke.net/dataformats/qd3dformat/qd3d.html)
- [Quesa's reader for the structure of binary files](https://github.com/jwwalker/Quesa/blob/a7dccbffb150a7590b5dea035f256d07c3c201de/Development/Source/FileFormats/Readers/3DMF/E3FFR_3DMF_Bin.cpp)
- [Quesa's reader for shapes](https://github.com/jwwalker/Quesa/blob/a7dccbffb150a7590b5dea035f256d07c3c201de/Development/Source/FileFormats/Readers/3DMF/E3FFR_3DMF_Geometry.cpp)
- [Just Solve the File Format Problem: 3DMF](http://fileformats.archiveteam.org/wiki/3DMF)
