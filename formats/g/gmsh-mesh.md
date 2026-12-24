---
id: gmsh-mesh
name: "Gmsh mesh (MSH)"
also_known_as: ["MSH", "Gmsh MSH"]
kinds: ["3D model or scene", "scientific or geospatial"]
extensions: ["msh"]
mime_types: []
platforms: ["Windows", "Linux", "macOS", "Unix"]
developers: ["Christophe Geuzaine", "Jean-François Remacle"]
first_released: ""
date_basis: ""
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

# Gmsh mesh (MSH)

The mesh format of Gmsh, a free program that divides shapes into small elements for computer simulations. Many other programs can read it.

## How to recognise it

Since version 2 the file starts with a line `$MeshFormat`, also when the rest is binary. Text files of version 1 start with `$NOD`. Unknown sections or comments may stand before these lines.

## Versions and variants

| Version | Difference |
|---|---|
| 1 | `$NOD` with the points and `$ELM` with the elements; text only |
| 2 | points one by one, elements with a list of tags |
| 4 | points and elements in blocks, one for each part of the shape; the shape itself is described too |

The manual calls version 1 and version 2 old formats that are still read.

## What opens it

| Program | What it does |
|---|---|
| Gmsh | the program itself |
| meshio | a Python library that converts meshes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Gmsh: reference manual, chapter on the file formats](http://gmsh.info/doc/texinfo/gmsh.html)
- [meshio: the reader of version 4.1](https://github.com/nschloe/meshio/blob/b2ee99842e119901349fdeee06b5bf61e01f450a/src/meshio/gmsh/_gmsh41.py)
- [meshio: the reader of version 2.2](https://github.com/nschloe/meshio/blob/b2ee99842e119901349fdeee06b5bf61e01f450a/src/meshio/gmsh/_gmsh22.py)

## Samples

None recorded yet.

## Original software

- [Gmsh](https://gmsh.info/)

## Related formats

- [Gmsh post-processing view (POS)](../g/gmsh-post-processing.md): the older format for results
- [Gamma Mesh Format (MESH, MESHB)](../g/gamma-mesh-format.md): the mesh format of another program of this kind

## Technical specification

A section starts with `$Name` and ends with `$EndName`. Unknown sections are skipped, so they can be used as comments.

**Head.** `$MeshFormat` has the version, 0 for text or 1 for binary, and the size of a whole number of the type `size_t`. In a binary file the 32-bit number 1 follows. It shows the byte order.

**Sections of version 4:**

| Section | Contents |
|---|---|
| `$PhysicalNames` | names that the user gave to groups: dimension, number, name |
| `$Entities` | the points, curves, surfaces and volumes of the shape |
| `$PartitionedEntities` | the same for a mesh split between several computers |
| `$Nodes` | the points |
| `$Elements` | the elements |
| `$Periodic` | points that belong together on opposite sides |
| `$GhostElements` | elements at the borders of a split mesh |
| `$NodeData`, `$ElementData`, `$ElementNodeData` | results for points or elements |

**Points** in version 4.1: the number of blocks, of all points, the lowest and the highest point number. Each block has the dimension and number of the part, whether surface coordinates follow, and the number of its points; then all point numbers; then x, y and z of each.

**Elements** in version 4.1: the number of blocks and so on as above. Each block has the dimension and number of the part, the type and the count. An element is its number and the numbers of its points.

**Version 2.** A point is a number and x, y, z. An element is a number, a type, the count of tags, the tags, and the points. The first tag is the group of the user, the second the part of the shape.

**Version 1.** An element is a number, a type, the group, the part, the count of points, and the points.

| Type | Element | Points |
|---|---|---|
| 1 | line | 2 |
| 2 | triangle | 3 |
| 3 | quadrangle | 4 |
| 4 | tetrahedron | 4 |
| 5 | hexahedron | 8 |
| 6 | prism | 6 |
| 7 | pyramid | 5 |
| 15 | point | 1 |

Types 8 to 14 and from 16 on are the same shapes with extra points on edges, faces or inside. Numbers of points start at 1 and may have gaps.

## Open questions and notes

There are also small changes between 4.0, 4.1 and later versions. The manual describes only the newest one in full.

## Sources

- [Gmsh: reference manual, chapter on the file formats](http://gmsh.info/doc/texinfo/gmsh.html)
- [meshio: the reader of version 4.1](https://github.com/nschloe/meshio/blob/b2ee99842e119901349fdeee06b5bf61e01f450a/src/meshio/gmsh/_gmsh41.py)
- [meshio: the reader of version 2.2](https://github.com/nschloe/meshio/blob/b2ee99842e119901349fdeee06b5bf61e01f450a/src/meshio/gmsh/_gmsh22.py)
