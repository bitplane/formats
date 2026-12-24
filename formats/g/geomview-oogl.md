---
id: geomview-oogl
name: "Geomview OOGL file"
also_known_as: ["OOGL", "Object Oriented Graphics Library", "WebOOGL", "Geomview object file"]
kinds: ["3D model or scene"]
extensions: ["oogl", "oog", "quad", "mesh", "bez", "bbp", "vect", "skel", "sph", "inst", "list", "grp", "prj"]
mime_types: []
platforms: ["Unix"]
developers: ["The Geometry Center"]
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
needs: ["date", "samples", "original software"]
---

# Geomview OOGL file

OOGL is the family of small text formats that Geomview reads. Geomview is the 3D viewer of the Geometry Center. Each kind of shape has its own keyword: a mesh, a list of polygons, a set of lines, a sphere. Lists and instances combine them into larger scenes.

## How to recognise it

A file starts with a keyword such as `MESH`, `QUAD`, `VECT`, `SKEL`, `BEZ333`, `SPHERE`, `INST` or `LIST`. Letters before the keyword say what each vertex carries, as in `CMESH` or `UVMESH`. A file may also start with `{`. Comments start with `#`.

There is no fixed signature, and the polygon list `OFF` is used far beyond Geomview: see [Object File Format (Geomview OFF)](../o/object-file-format-off.md).

## Versions and variants

| Keyword | What it holds |
|---|---|
| `QUAD`, `POLY` | loose four-sided faces |
| `MESH` | a grid of points |
| `BBP`, `BEZ` | Bezier patches |
| `VECT` | lines, each with its own points |
| `OFF` | polygons that share points: see [Object File Format (Geomview OFF)](../o/object-file-format-off.md) |
| `SKEL` | lines that share points |
| `SPHERE` | one sphere |
| `INST` | one object, placed once or many times |
| `LIST`, `TLIST` | a list of objects, a list of matrices |
| `DISCGRP` | a discrete group, for tilings and curved spaces |
| `COMMENT` | named data that the viewer keeps but does not use |

`GROUP` is an old name for `INST`. The same documentation describes objects for transformations, cameras, windows, materials and lights.

## What opens it

| Program | What it does |
|---|---|
| Geomview | the original viewer, free, with source code |
| jReality | free Java library for 3D pictures. Its reader takes `OFF`, `MESH`, `VECT`, `SPHERE`, `INST`, `LIST` and `TLIST` in text form. |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OOGL file formats, from the Geomview manual, October 1996](https://paulbourke.net/dataformats/oogl/)
- [Geomview's readers for grids](https://github.com/geomview/geomview/blob/1d6759ec9771fbc6bdc71ec79b7a5a28711cd9fd/src/lib/gprim/mesh/meshload.c), [lines](https://github.com/geomview/geomview/blob/1d6759ec9771fbc6bdc71ec79b7a5a28711cd9fd/src/lib/gprim/vect/vectload.c), [Bezier patches](https://github.com/geomview/geomview/blob/1d6759ec9771fbc6bdc71ec79b7a5a28711cd9fd/src/lib/gprim/bezier/bezload.c), [quads](https://github.com/geomview/geomview/blob/1d6759ec9771fbc6bdc71ec79b7a5a28711cd9fd/src/lib/gprim/quad/quadload.c) and [skeletons](https://github.com/geomview/geomview/blob/1d6759ec9771fbc6bdc71ec79b7a5a28711cd9fd/src/lib/gprim/skel/skelload.c)
- [Geomview's routines for numbers](https://github.com/geomview/geomview/blob/1d6759ec9771fbc6bdc71ec79b7a5a28711cd9fd/src/lib/oogl/util/futil.c)
- [jReality's reader](https://github.com/sechel/jreality/blob/ed498d417804447c15398dc1f75b6bfc108804be/src-io/de/jreality/reader/ReaderOOGL.java)

## Samples

None recorded yet.

## Original software

The source code of Geomview is on [GitHub](https://github.com/geomview/geomview).

## Related formats

- [Object File Format (Geomview OFF)](../o/object-file-format-off.md): the polygon list of this family

## Technical specification

**Text form.** Words and numbers are divided by any white space. Upper and lower case matter. Numbers and keywords may stand on one line or on many.

**Letters before the keyword.** They have a fixed order, for example `STCN4` before `OFF`. The values of a vertex then follow in the opposite order: position (x, y, z, and w after a `4`), normal, colour (red, green, blue, alpha from 0 to 1), texture position (s, t).

**Binary form.** The keyword is followed by a space, the word `BINARY` and a line end. Then come 32-bit integers and 32-bit IEEE floats, all big-endian.

| Keyword | After the keyword |
|---|---|
| `[C][N][4]QUAD` | vertices in groups of four, up to the end. The binary form has the number of faces first. |
| `[ST][C][N][Z][4][U][V]MESH` | number of points along u, then along v, then the points. u runs fastest. `Z` means that only heights are stored, and `u` or `v` in small letters that the grid is closed in that direction. |
| `[ST][C]BBP` | patches of 4 by 4 points with x, y, z |
| `[C]BEZ` u v n `[_ST]` | patches of degree u and v (1 to 6) with n numbers per point (3 or 4). (u+1) × (v+1) points with u running fastest, then the texture positions of the 4 corners, then their 4 colours. |
| `[4]VECT` | number of lines, points and colours; the number of points in each line; the number of colours for each line; the points; the colours |
| `[C][4][n]SKEL` | number of points and lines, the points, and for each line a count and point numbers from 0 |
| `SPHERE` | radius, then the centre |

In `VECT`, a negative number of points marks a closed line. A line with 0 colours takes the last colour used. In the binary form, these two lists hold 16-bit numbers.

**Nesting.** An object may stand in braces. In front of its keyword there can be `define` with a name, or an `appearance` block. In place of the object, `< file` takes it from another file and `: name` uses one defined earlier.

**Matrices** have 16 numbers in rows. A point is a row vector to the left of the matrix, so the shift stands in the fourth row.

## Open questions and notes

- The manual gives the corners of a Bezier patch in two different orders. The section with the syntax has (0,0), (0,v), (u,0), (u,v). The explanation has (0,0), (u,0), (0,v), (u,v). A comment in the reader says "v-major order".
- The manual has no binary form for `SKEL`. The present reader accepts one.
- We did not read the parts on `DISCGRP`, cameras and windows closely enough to describe them here.
- WebOOGL is listed with the ending `.oog`. We have no description of what is special about it.

## Sources

- Date: no source
- [OOGL file formats, from the Geomview manual, October 1996](https://paulbourke.net/dataformats/oogl/)
- [Geomview's readers for grids](https://github.com/geomview/geomview/blob/1d6759ec9771fbc6bdc71ec79b7a5a28711cd9fd/src/lib/gprim/mesh/meshload.c)
- [lines](https://github.com/geomview/geomview/blob/1d6759ec9771fbc6bdc71ec79b7a5a28711cd9fd/src/lib/gprim/vect/vectload.c)
- [Bezier patches](https://github.com/geomview/geomview/blob/1d6759ec9771fbc6bdc71ec79b7a5a28711cd9fd/src/lib/gprim/bezier/bezload.c)
- [quads](https://github.com/geomview/geomview/blob/1d6759ec9771fbc6bdc71ec79b7a5a28711cd9fd/src/lib/gprim/quad/quadload.c)
- [skeletons](https://github.com/geomview/geomview/blob/1d6759ec9771fbc6bdc71ec79b7a5a28711cd9fd/src/lib/gprim/skel/skelload.c)
- [Geomview's routines for numbers](https://github.com/geomview/geomview/blob/1d6759ec9771fbc6bdc71ec79b7a5a28711cd9fd/src/lib/oogl/util/futil.c)
- [jReality's reader](https://github.com/sechel/jreality/blob/ed498d417804447c15398dc1f75b6bfc108804be/src-io/de/jreality/reader/ReaderOOGL.java)
