---
id: tetgen
name: "TetGen files (NODE, POLY, SMESH, ELE, FACE, EDGE)"
also_known_as: ["TetGen NODE", "TetGen POLY", "TetGen SMESH", "TetGen ELE"]
kinds: ["3D model or scene"]
extensions: ["node", "poly", "smesh", "ele", "face", "edge", "neigh", "vol", "var", "mtr", "region"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["Hang Si", "Weierstrass Institute for Applied Analysis and Stochastics"]
first_released: "<=2005"
date_basis: "sourced limit: version 1.3.4 of the program of June 2005"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# TetGen files (NODE, POLY, SMESH, ELE, FACE, EDGE)

TetGen fills a solid with small tetrahedra, as needed for calculations with finite elements. It reads the surface of the solid from a small text file and writes the result as a group of text files with the same name and different endings: points in one, tetrahedra in another, the outer triangles in a third.

## How to recognise it

There is no mark. The files are lines of numbers. The first line gives the number of entries and then a few small numbers that say what each entry has.

## Versions and variants

| Ending | Contents | First line |
|---|---|---|
| `.node` | points | points, dimension (3), number of attributes, 1 if there are markers |
| `.poly` | the surface of the solid, with holes and regions | as `.node` |
| `.smesh` | the same with simple facets | as `.node` |
| `.ele` | tetrahedra | tetrahedra, points in each (4 or 10), number of attributes |
| `.face` | triangles | triangles, 1 if there are markers |
| `.edge` | edges | edges, 1 if there are markers |
| `.neigh` | the neighbours of each tetrahedron | tetrahedra, 4 |
| `.vol` | largest volume allowed for each tetrahedron | number of entries |
| `.mtr` | wanted size of the mesh at each point | points, values for each (1, 3 or 6) |
| `.var` | limits for single facets and edges | number of entries |

## What opens it

| Program | What it does |
|---|---|
| TetGen | reads and writes them; it also reads OFF, PLY, STL and other models |
| meshio | Python library, reads and writes the pair of `.node` and `.ele` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [TetGen's source](https://github.com/TetGen/TetGen/blob/258776e1e61ed6b13fa8c6348d7729a77dbc5f01/tetgen.cxx): functions with names starting with `load_` and `save_`
- [TetGen's list of changes](https://github.com/TetGen/TetGen/blob/258776e1e61ed6b13fa8c6348d7729a77dbc5f01/CHANGELOG.md)
- [Read-me of TetGen](https://github.com/TetGen/TetGen/blob/258776e1e61ed6b13fa8c6348d7729a77dbc5f01/README.md): maker and versions
- [TetGen reader of meshio](https://github.com/nschloe/meshio/blob/b2ee99842e119901349fdeee06b5bf61e01f450a/src/meshio/tetgen/_tetgen.py)
- [TetGen's file formats](https://www.wias-berlin.de/software/tetgen/fformats.html): the description by the maker

## Samples

- [Example files](https://www.wias-berlin.de/software/tetgen/1.5/fformats.examples.html) on the maker's site: `tet.poly`, `bar3.poly`, `socket.poly`, `brain.node`, `brain.smesh` and more

## Original software

- [TetGen](https://www.wias-berlin.de/software/tetgen/) 1.5.0, 4 November 2013, source for all systems, on the maker's site
- [TetGen 1.4.3](https://www.wias-berlin.de/software/tetgen/tetgen143.html), an older version, on the same site

## Related formats

- [Object File Format (Geomview OFF)](../o/object-file-format-off.md), [PLY](../p/ply-polygon-file-format.md) and [STL](../s/stl-stereolithography.md): surfaces that TetGen reads as well
- [VoxBlast polygon file](../v/voxblast-poly.md): another format with the ending `.poly`
- [BrainNet Viewer surface, node and edge files](../b/brainnet-viewer-nv.md): has `.node` and `.edge` files with other contents

## Technical specification

All files are text. `#` starts a comment. TetGen treats spaces, tabs, commas and semicolons between numbers alike, and skips lines without a number. The first point may be number 0 or 1; the first line of points shows which of the two is used in the whole group.

### Points

`number x y z [attributes] [marker]`

### Tetrahedra, triangles, edges

`number p1 p2 p3 p4 [attributes]`, with ten points if the edges have a point in the middle; `number p1 p2 p3 [marker]`; `number p1 p2 [marker]`.

### Surface: `.poly` and `.smesh`

Both have four parts, one after the other:

1. Points, as in a `.node` file. If the first number is 0, the points are read from the `.node` file with the same name.
2. Facets. The first line has the number of facets, and a 1 if they have markers.
3. Holes. The number of holes, then for each `number x y z`: a point somewhere inside the hollow space.
4. Regions, which may be missing. The number of regions, then for each `number x y z attribute volume`: a point inside the region, a value for its tetrahedra, and the largest volume allowed in it. If only one of the two last values is there, TetGen uses it for both.

A facet in a `.poly` file is flat, but may be made of several polygons and have holes:

```
polygons holes marker
corners p1 p2 p3 ...
...
number x y z
```

The first line is there once, the second for each polygon, the last for each hole of the facet. In a `.smesh` file a facet is a single line, `corners p1 p2 p3 ... marker`. A long list of corners may go on in the next line.

## Open questions and notes

- TetGen also takes a `.node` file in the form of the program rbox (see [Qhull output files (OFF, Mathematica, Maple, Geomview)](../q/qhull-output.md)): first the dimension, then the number of points, then coordinates without a number in front.

## Sources

- [TetGen's source](https://github.com/TetGen/TetGen/blob/258776e1e61ed6b13fa8c6348d7729a77dbc5f01/tetgen.cxx)
- [TetGen's list of changes](https://github.com/TetGen/TetGen/blob/258776e1e61ed6b13fa8c6348d7729a77dbc5f01/CHANGELOG.md)
- [Read-me of TetGen](https://github.com/TetGen/TetGen/blob/258776e1e61ed6b13fa8c6348d7729a77dbc5f01/README.md)
- [TetGen reader of meshio](https://github.com/nschloe/meshio/blob/b2ee99842e119901349fdeee06b5bf61e01f450a/src/meshio/tetgen/_tetgen.py)
