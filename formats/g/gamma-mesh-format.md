---
id: gamma-mesh-format
name: "Gamma Mesh Format (MESH, MESHB)"
also_known_as: ["Medit mesh", "GMF", "INRIA mesh", "libMeshb"]
kinds: ["3D model or scene", "scientific or geospatial"]
extensions: ["mesh", "meshb", "sol", "solb"]
mime_types: []
platforms: ["Unix", "Linux", "Windows", "macOS"]
developers: ["INRIA", "Loïc Maréchal"]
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

# Gamma Mesh Format (MESH, MESHB)

Meshes for computer simulations, from the Gamma project of the French research institute INRIA. `.mesh` is text, `.meshb` binary. Results of a calculation go into files of the same build with the endings `.sol` and `.solb`.

## How to recognise it

A text file starts with the word `MeshVersionFormatted` and a number, after comments if there are any.

A binary file starts with the 32-bit number 1, in either byte order, then the version from 1 to 4, then the number 3 (the code of the first keyword, `Dimension`).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| libMeshb | the library for the format |
| meshio | a Python library that converts meshes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Loïc Maréchal: The libMeshb library (PDF), with the list of keywords](https://github.com/LoicMarechal/libMeshb/blob/4fe30218ff8ca51e4525d6bcfa43c4197080b0f6/Documentation/libMeshb7.pdf)
- [libMeshb: overview](https://github.com/LoicMarechal/libMeshb/blob/4fe30218ff8ca51e4525d6bcfa43c4197080b0f6/README.md)
- [meshio: the reader and writer](https://github.com/nschloe/meshio/blob/b2ee99842e119901349fdeee06b5bf61e01f450a/src/meshio/medit/_medit.py)
- [meshio: the keywords of the binary files](https://github.com/nschloe/meshio/blob/b2ee99842e119901349fdeee06b5bf61e01f450a/src/meshio/medit/_medit_internal.py)

## Samples

None recorded yet.

## Original software

- [libMeshb](https://github.com/LoicMarechal/libMeshb)

## Related formats

- [Gmsh mesh (MSH)](../g/gmsh-mesh.md): the mesh format of another program of this kind

## Technical specification

**Text.** A file is a list of keywords. Most are followed by a count and then that many rows. `#` starts a comment and `End` closes the file.

| Keyword | Numbers in a row |
|---|---|
| `MeshVersionFormatted` | one number: 1 for floats, 2 for doubles |
| `Dimension` | one number: 2 or 3 |
| `Vertices` | the coordinates and a reference |
| `Edges` | 2 points and a reference |
| `Triangles` | 3 points and a reference |
| `Quadrilaterals` | 4 points and a reference |
| `Tetrahedra` | 4 points and a reference |
| `Pyramids` | 5 points and a reference |
| `Prisms` | 6 points and a reference |
| `Hexahedra` | 8 points and a reference |

Points are counted from 1. The reference is a number that the user gives to a part or a material.

**Binary.** After the 1 and the version, each keyword is stored as:

1. the code of the keyword, 32 bits
2. the position in the file of the next keyword, or 0 at the end
3. the count, if the keyword has one
4. the rows

| Version | Whole numbers | Coordinates | Positions |
|---|---|---|---|
| 1 | 32 bits | floats | 32 bits |
| 2 | 32 bits | doubles | 32 bits |
| 3 | 32 bits | doubles | 64 bits |
| 4 | 64 bits | doubles | 64 bits |

Some codes: 3 dimension, 4 vertices, 5 edges, 6 triangles, 7 quadrilaterals, 8 tetrahedra, 9 prisms, 10 hexahedra, 13 corners, 14 ridges, 20 normals at vertices, 49 pyramids, 54 end.

## Open questions and notes

libMeshb says that the format has more than 200 kinds of data today; its document lists most of them.

The two sources differ on version 4. meshio reads all whole numbers with 64 bits. The document's table says the same, but its text says that only counts and numbers of points have 64 bits.

The source code of the library gives December 1999 as its beginning. Whether the format is older isn't known.

## Sources

- [Loïc Maréchal: The libMeshb library (PDF), with the list of keywords](https://github.com/LoicMarechal/libMeshb/blob/4fe30218ff8ca51e4525d6bcfa43c4197080b0f6/Documentation/libMeshb7.pdf)
- [libMeshb: overview](https://github.com/LoicMarechal/libMeshb/blob/4fe30218ff8ca51e4525d6bcfa43c4197080b0f6/README.md)
- [meshio: the reader and writer](https://github.com/nschloe/meshio/blob/b2ee99842e119901349fdeee06b5bf61e01f450a/src/meshio/medit/_medit.py)
- [meshio: the keywords of the binary files](https://github.com/nschloe/meshio/blob/b2ee99842e119901349fdeee06b5bf61e01f450a/src/meshio/medit/_medit_internal.py)
