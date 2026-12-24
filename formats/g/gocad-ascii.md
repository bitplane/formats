---
id: gocad-ascii
name: "GOCAD ASCII object"
also_known_as: ["GOCAD TSurf", "GOCAD Voxet", "GOCAD SGrid", "GOCAD GSurf"]
kinds: ["3D model or scene", "scientific or geospatial"]
extensions: ["ts", "so", "vo", "sg"]
mime_types: []
platforms: []
developers: ["Earth Decision"]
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

# GOCAD ASCII object

The files of the geology program GOCAD: surfaces, lines, wells and grids of the ground. An object is a text with one statement on each line. The values of grids are mostly in separate binary files next to it.

## How to recognise it

The first line is `GOCAD`, the kind of object and a version, for example `GOCAD TSurf 1.0`. The names are case-sensitive.

## Versions and variants

| Kind | Contents |
| --- | --- |
| `VSet` | points |
| `PLine` | lines |
| `TSurf` | a surface of triangles |
| `TSolid` | a body of tetrahedra |
| `Voxet` | a regular 3D grid |
| `SGrid` | a grid that follows the layers |
| `GSurf` | a regular 2D grid, such as a height map |
| `Well` | a drill hole with its measurements |
| `Model3d`, `GShape`, `Group` | whole models, shapes and groups of objects |

## What opens it

| Program | What it does |
|---|---|
| LaGriT (Fortran) | reads `TSurf` and `TSolid`; public source |
| 3DVisualizer (C++) | reads `Voxet`; public source |
| spatialdata (C++) | reads `Voxet`; public source |
| Seismic Unix (C) | writes `Voxet`; public source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ASCII file data formats](http://paulbourke.net/dataformats/gocad/gocad.pdf): the chapter from the maker's guide for developers, as a print of a web page from 2008. It covers all kinds of object with examples.
- [LaGriT: `read_gocad_tsurf.f`](https://github.com/lanl/LaGriT/blob/c2601432e41e47321d1953508b2c4aa17d4d1e56/src/read_gocad_tsurf.f): a reader for surfaces and bodies. 48 of the last 300 commits of its repository are marked as written with an AI helper.
- [3DVisualizer: `GocadVoxetFile.cpp`](https://github.com/KeckCAVES/3DVisualizer/blob/a7b60d1b91fd44d3d98d1ef9de019e9f3d94c7b6/Concrete/GocadVoxetFile.cpp) and [spatialdata: `GocadVoxet.cc`](https://github.com/geodynamics/spatialdata/blob/2ade24337a626417e2ab2b1e0d54c9e64fc7f180/libsrc/spatialdata/spatialdb/GocadVoxet.cc): two readers for 3D grids.
- [Seismic Unix: `su2voxet.c`](https://github.com/JohnWStockwellJr/SeisUnix/blob/4db4181f654e474507721412bd333708b62f81a1/src/su/main/gocad/su2voxet.c): writes 3D grids from seismic data.

## Samples

The guide has short examples in its text.

## Original software

None recorded yet.

## Related formats

- [SEG-Y](../s/seg-y.md), from which a `Voxet` can take its values directly

## Technical specification

**All objects.** A first line with kind and version, an optional block `HEADER {` … `}` with lines `name:value`, the body, and `END`. A file can hold several objects. Lines that begin with `#` are comments. A block from `GOCAD_ORIGINAL_COORDINATE_SYSTEM` to `END_ORIGINAL_COORDINATE_SYSTEM` can give the names and units of the axes and say whether z counts up (`Elevation`) or down (`Depth`).

**Points, lines, surfaces, bodies**

| Line | Meaning |
| --- | --- |
| `VRTX id x y z` | a point |
| `PVRTX id x y z v1 v2 …` | a point with values, whose names are in the line `PROPERTIES` |
| `ATOM id1 id2` | a new point at the place of the earlier point id2, but not joined to it |
| `SEG id1 id2` | a piece of a line |
| `TRGL id1 id2 id3` | a triangle |
| `TETRA id1 id2 id3 id4` | a tetrahedron |
| `ILINE`, `TFACE`, `TVOLUME`, `SUBVSET` | begin a separate part of the object |
| `BSTONE id`, `BORDER id id1 id2` | marks on the edge of a surface |

If a `PLine` has no `SEG`, its points make one open line in the order of the file.

**Voxet**

| Line | Meaning |
| --- | --- |
| `AXIS_O`, `AXIS_U`, `AXIS_V`, `AXIS_W` | origin and the three directions, in x, y, z |
| `AXIS_MIN`, `AXIS_MAX` | corners of the grid along these directions; the defaults are 0 and 1 |
| `AXIS_N` | number of points in each direction |
| `AXIS_D` | distance between points; can be left out |
| `PROPERTY n "name"` | begins a value; the other lines about it repeat the number n |
| `PROP_ESIZE` | bytes for one value, 1 or 4 |
| `PROP_ETYPE` | `IEEE` or `IBM` floats |
| `PROP_FORMAT` | `RAW` or `SEGY` |
| `PROP_NO_DATA_VALUE` | value for "nothing known" |
| `PROP_FILE`, `PROP_OFFSET` | the binary file and the byte where the values begin |
| `DATA` | the values follow as text instead |

The values run along U first, then V, then W. The guide gives no byte order for them. 3DVisualizer and spatialdata read the high byte first, and Seismic Unix writes it that way.

**GSurf.** A 2D grid with the same lines for the axes. Its first value is always named `W` and gives the height: point = place on the U-V plane + W × `AXIS_W`. The values are 32-bit floats with U running fastest. As text they can be in four forms, set by `PROP_ASCII_MODE`: U first, V first, with grid numbers, or with x and y.

**SGrid.** `AXIS_N` gives the number of points. Their places are in a binary file (`POINTS_FILE`, `POINTS_OFFSET`) or in a text file with places, values, a flag and grid numbers (`ASCII_DATA_FILE`). `PROP_ALIGNMENT` says whether values belong to the points (`POINTS`) or to the cells between them (`CELLS`), which are one fewer in each direction. `SPLIT` lines give further places for a point that a fault cuts apart.

## Open questions and notes

- The guide mentions only the ending `.sg`. `.ts` for surfaces and `.so` for bodies come from LaGriT, `.vo` for 3D grids from Seismic Unix. Endings for the other kinds weren't found in the sources opened.

## Sources

- Date: no source
- [ASCII file data formats](http://paulbourke.net/dataformats/gocad/gocad.pdf)
- [LaGriT: `read_gocad_tsurf.f`](https://github.com/lanl/LaGriT/blob/c2601432e41e47321d1953508b2c4aa17d4d1e56/src/read_gocad_tsurf.f)
- [3DVisualizer: `GocadVoxetFile.cpp`](https://github.com/KeckCAVES/3DVisualizer/blob/a7b60d1b91fd44d3d98d1ef9de019e9f3d94c7b6/Concrete/GocadVoxetFile.cpp)
- [spatialdata: `GocadVoxet.cc`](https://github.com/geodynamics/spatialdata/blob/2ade24337a626417e2ab2b1e0d54c9e64fc7f180/libsrc/spatialdata/spatialdb/GocadVoxet.cc)
- [Seismic Unix: `su2voxet.c`](https://github.com/JohnWStockwellJr/SeisUnix/blob/4db4181f654e474507721412bd333708b62f81a1/src/su/main/gocad/su2voxet.c)
