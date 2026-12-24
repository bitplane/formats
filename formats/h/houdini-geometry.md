---
id: houdini-geometry
name: "Houdini geometry (geo, bgeo)"
also_known_as: ["GEO", "BGEO", "BHCLASSIC", "PGEOMETRY", "NSJ"]
kinds: ["3D model or scene"]
extensions: ["geo", "bgeo", "bhclassic", "geo.gz", "bgeo.gz", "geo.sc", "bgeo.sc"]
mime_types: []
platforms: ["Linux", "Windows", "macOS"]
developers: ["Side Effects Software"]
first_released: "1996"
date_basis: "the first version of Houdini, https://en.wikipedia.org/wiki/Houdini_%28software%29; which version wrote the first file of this kind was not found"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Houdini geometry (geo, bgeo)

The files in which Houdini, the animation and effects program of SideFX, keeps geometry: points, polygons, curves, surfaces, particles and volumes, with any number of named values attached to them. There are two quite different formats under the same endings. The older one is a text (`.geo`) or its binary counterpart (`.bgeo`). With version 12 it was replaced by a format in JSON, again as text or in a binary form of JSON.

## How to recognise it

| Form | Start of the file |
|---|---|
| old text | `PGEOMETRY` |
| old binary | `Bgeo`, then `V` and the version 5 (32 bits, big-endian) |
| new text | `[`, a JSON list, with the word `fileversion` close to the start |
| new binary | the bytes 7F 4E 53 4A 62, that is 7F and `NSJb` |
| new, packed with Blosc | `scf1` |
| any, packed with gzip | 1F 8B |

## Versions and variants

- **Up to Houdini 11:** the old format. Partio's code advises to write it from later versions under the ending `.bhclassic`.
- **From Houdini 12:** JSON.
- **`.gz`** and **`.sc`** at the end of the name mark a packed file.

## What opens it

| Program | What it does |
|---|---|
| [Partio](https://github.com/wdas/partio) | library in C++ by Walt Disney Animation Studios; particles from the old text and binary forms |
| [bgeo_reader](https://github.com/LaikaStudios/bgeo_reader) | library in C++ by Laika for files of Houdini 13 to 16.5; it needs Houdini's own JSON library |
| [GEO/FBX Auto Import](https://github.com/abyrvalg379/geo-fbx-auto-import) | add-on for Blender, 2026; old text and all new forms, `.sc` only on Windows |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [geo/bgeo format](https://www.sidefx.com/docs/houdini/io/formats/geo.html): SideFX's description of the old text form.
- [The .geo/.bgeo file format](https://www.sidefx.com/docs/hdk/_h_d_k__g_a__using.html) in the Houdini Development Kit: the new format in outline. It says that Houdini installs a reference reader in Python for the binary JSON (`public/binary_json`) and for the layout (`public/hgeo`).
- [BGEO.cpp](https://github.com/wdas/partio/blob/cb91fd734fce64d01a3ff8fc4f293e7142c1838a/src/lib/io/BGEO.cpp) in Partio: the old binary form.
- [Detail.cpp](https://github.com/LaikaStudios/bgeo_reader/blob/61f53a4093eff2161986806046c61fe17c77023d/bgeo/parser/Detail.cpp) and [Attribute.cpp](https://github.com/LaikaStudios/bgeo_reader/blob/61f53a4093eff2161986806046c61fe17c77023d/bgeo/parser/Attribute.cpp) in Laika's reader: the parts of the new format.
- [bgeo_parser.py](https://github.com/abyrvalg379/geo-fbx-auto-import/blob/2aecfa5e2b6620d2c2c9329066f11079694ff77c/fbx_ascii_import/bgeo_parser.py) in the Blender add-on: the binary JSON, byte by byte. Its [notice](https://github.com/abyrvalg379/geo-fbx-auto-import/blob/2aecfa5e2b6620d2c2c9329066f11079694ff77c/NOTICE.md) says that it was worked out from files of Houdini 20.5.

## Samples

None recorded yet.

## Original software

[Houdini](https://www.sidefx.com/) at SideFX.

## Related formats

- [Houdini picture](../h/houdini-pic.md) and [Houdini Random Access Texture](../h/houdini-rat.md): the pictures of the same program.
- [Alembic](../a/alembic.md): exchange format that Houdini reads and writes.

## Technical specification

### Old text form

The parts follow in this order:

1. `PGEOMETRY`.
2. Counts, each after a word: `NPoints`, `NPrims`, `NPointGroups`, `NPrimGroups`, `NPointAttrib`, `NVertexAttrib`, `NPrimAttrib`, `NAttrib`.
3. If there are values for points, the word `PointAttrib` and their definitions. Then the points.
4. If there are any, `VertexAttrib` and `PrimitiveAttrib` with their definitions. Then the primitives.
5. The definitions and values for the whole geometry.
6. The groups of points, then those of primitives.
7. `beginExtra` and `endExtra`, with nothing between them.

A definition has a name, the number of values, a type and the default, such as `N 3 float 0 0 0`. The types are `integer`, `float`, `string` (32 characters) and `index`. An `index` is a number that points into a list of strings, which the definition holds; -1 means not set.

A point has x, y, z and w, then its values in round brackets. SideFX notes that x, y and z must still be multiplied by w to get true homogeneous coordinates.

A primitive begins with its kind. When several of the same kind follow each other, `Run`, their number and the kind stand once before them.

| Kind | What follows |
|---|---|
| `Poly` | number of corners, `<` for a closed face or `:` for an open one, the corners |
| `NURBCurve`, `BezierCurve` | the same, with the basis before the corners |
| `Mesh` | columns, rows, `open` or `wrap` for each direction, how the points are joined (`rows`, `cols`, `rowcol`, `quad`, `tri`, `atri`), the corners |
| `NURBMesh`, `BezierMesh` | like a mesh, with two bases and curves that trim the surface |
| `Circle`, `Sphere` | one point and a 3 × 3 matrix |
| `Tube` | one point, taper (1 a tube, 0 a cone), `closed` or `open`, a matrix |
| `MetaBall` | one point, the kernel, a weight, a matrix |
| `MetaSQuad` | one point, two exponents, the kernel, a weight, a matrix |
| `Part` | number of particles, their points |
| `PasteSurf` | surfaces pasted onto each other |

A corner is the number of a point, counted from 0, then its values in round brackets. The values of the primitive follow in square brackets.

A group is a line with the name, `unordered` or `ordered`, the number of elements and a string of 0 and 1, one for each element. An ordered group also has the list of its members in order.

### Old binary form

All numbers are big-endian. Partio reads version 5:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `Bgeo` |
| 4 | 1 | `V` |
| 5 | 4 | version, 5 |
| 9 | 4 | number of points |
| 13 | 4 | number of primitives |
| 17 | 4 | number of groups of points |
| 21 | 4 | number of groups of primitives |
| 25 | 4 | number of values for each point |
| 29 | 4 | number of values for each corner |
| 33 | 4 | number of values for each primitive |
| 37 | 4 | number of values for the whole geometry |

A definition is: length of the name (16 bits), the name, number of values (16 bits), type (32 bits). For the types 0 (float), 1 (integer) and 5 (vector) the defaults follow, 4 bytes each. For the type 4 (index) the number of strings follows (32 bits), then each string with its length (16 bits). Type 2 is a string; Partio gives up there.

After the definitions for points come the points: x, y, z, w as 32-bit floats, then the values, 4 bytes each. Then come the definitions for primitives and the primitives. Partio knows only the kind 00 00 80 00 (hexadecimal), particles: their number (32 bits) and the numbers of the points, with 16 bits each when there are fewer than 65,536 points, else with 32.

### New format: the parts

The file is one list in which names and values alternate:

| Name | Contents |
|---|---|
| `fileversion` | version of Houdini as text |
| `hasindex` | whether an index stands at the end |
| `pointcount`, `vertexcount`, `primitivecount` | the numbers of points, corners and primitives |
| `info` | program, date, size of the geometry and so on |
| `topology` | in `pointref`, `indices`: for each corner the number of its point |
| `attributes` | `vertexattributes`, `pointattributes`, `primitiveattributes`, `globalattributes` |
| `primitives` | the primitives, mostly in runs of the same kind |
| `pointgroups`, `primitivegroups`, `edgegroups` | the groups |
| `sharedprimitivedata` | data used by several primitives |
| `index`, `indexposition` | positions of the parts in the file |

An attribute is a list of two: first its `scope`, `type`, `name` and `options`, then its data, with `size` and `storage`. The numbers stand under `values` in one of two ways:

- `tuples`: one small list for each element. This is the usual way in text files.
- `rawpagedata`: one long list, cut into pages of `pagesize` elements. `packing` says how a tuple is split: with `[3,1]` each page has first the x, y, z of all its elements and then all their w. If `constantpageflags` marks a page as constant, the part is stored only once for the page.

A run of polygons (`Polygon_run`, in binary files `p_r`) has `startvertex`, `nprimitives` and the numbers of corners, either as a list `nvertices` or as pairs of a number of corners and a repeat count, `nvertices_rle`. The binary names of these are `s_v`, `n_p`, `n_v` and `r_v`. `PolygonCurve_run` (`c_r`) holds open polygons.

### Binary JSON

After the five bytes of the signature comes one value. The first byte says what it is. Numbers are little-endian.

| Byte (hexadecimal) | Meaning |
|---|---|
| 5B … 5D | list |
| 7B … 7D | table of names and values |
| 30, 31 | false, true |
| 10 | true or false in 32 bits |
| 11, 12, 13, 14 | whole number with a sign, 8, 16, 32 or 64 bits |
| 19, 1A | floating-point number, 32 or 64 bits |
| 27 | a string: length, bytes |
| 2B | defines a string: its number, length, bytes. A 26 with the same number follows and is the value itself |
| 26 | the string with this number |
| 40 | list of numbers of one kind: the byte of the kind, the count, the data. 18 stands for 8 bits without a sign; for 10 each value takes one bit, the lowest first, filled up to 32 bits |

Lengths, counts and string numbers are one byte up to F0. Above that, the low four bits of the byte say how many bytes the number has.

### Packed with Blosc

After `scf1` and 8 more bytes come chunks of Blosc2. Unpacked and put together they give a file as above. The size of a chunk stands in its own header: unpacked at byte 4, packed at byte 12. An index follows the last chunk.

## Open questions and notes

- The Blender add-on gives Houdini 12.5 as the start of the new format, SideFX says 12.
- Partio skips the primitives and stops at every kind other than particles, so its code does not show how polygons are stored in the old binary form.
- The binary JSON was read here only from the Blender add-on, whose author worked it out from files. Laika's reader leaves this step to Houdini's own library. SideFX's reference reader comes with Houdini and was not opened.
- SideFX states that the coordinates of the old format are "not true homogeneous": see above.
- In Houdini y points up. The Blender add-on swaps the axes for this.

## Sources

- [geo/bgeo format](https://www.sidefx.com/docs/houdini/io/formats/geo.html)
- [The .geo/.bgeo file format](https://www.sidefx.com/docs/hdk/_h_d_k__g_a__using.html)
- [BGEO.cpp](https://github.com/wdas/partio/blob/cb91fd734fce64d01a3ff8fc4f293e7142c1838a/src/lib/io/BGEO.cpp)
- [Detail.cpp](https://github.com/LaikaStudios/bgeo_reader/blob/61f53a4093eff2161986806046c61fe17c77023d/bgeo/parser/Detail.cpp)
- [Attribute.cpp](https://github.com/LaikaStudios/bgeo_reader/blob/61f53a4093eff2161986806046c61fe17c77023d/bgeo/parser/Attribute.cpp)
- [bgeo_parser.py](https://github.com/abyrvalg379/geo-fbx-auto-import/blob/2aecfa5e2b6620d2c2c9329066f11079694ff77c/fbx_ascii_import/bgeo_parser.py)
- [notice](https://github.com/abyrvalg379/geo-fbx-auto-import/blob/2aecfa5e2b6620d2c2c9329066f11079694ff77c/NOTICE.md)
