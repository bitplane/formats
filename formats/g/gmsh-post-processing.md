---
id: gmsh-post-processing
name: "Gmsh post-processing view (POS)"
also_known_as: ["POS"]
kinds: ["3D model or scene", "scientific or geospatial"]
extensions: ["pos"]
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

# Gmsh post-processing view (POS)

Results of a computer simulation to be shown in Gmsh: values at the corners of points, lines, surfaces and solids. The manual calls it an old format; newer files keep results in [Gmsh mesh (MSH)](../g/gmsh-mesh.md).

## How to recognise it

The first line is `$PostFormat`. Another text form has no head. It starts with `View "name" {`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Gmsh | the program itself |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Gmsh: reference manual, section on the legacy formats](http://gmsh.info/doc/texinfo/gmsh.html)

## Samples

None recorded yet.

## Original software

- [Gmsh](https://gmsh.info/)

## Related formats

- [Gmsh mesh (MSH)](../g/gmsh-mesh.md): the mesh format of the same program

## Technical specification

**Head.** `$PostFormat`, a line with the version (1.4), 0 for text or 1 for binary, and the size of a number, then `$EndPostFormat`.

**A view** stands between `$View` and `$EndView`:

1. The name, at most 256 characters, and the number of time steps.
2. The number of points with one value, with a vector, and with a tensor. The same three numbers follow for lines, triangles, quadrangles, tetrahedra, hexahedra, prisms and pyramids, and then for the shapes from lines on with extra points.
3. The number of labels in the plane and of their characters, then the same for labels in space.
4. The time of each step.
5. The lists of values, in the order of the counts.
6. The labels.

An entry in a list has x of all its points, then y, then z. After that come the values for the first time step, point by point, then for the next step. A vector has 3 values and a tensor 9.

A label in the plane has x, y, a style and the position of its first character. A label in space has z too. All characters stand together after the labels, each text ended by a zero byte. A negative x or y counts from the right or lower side, and a value above 99999 centres the label. The style has the size in the lowest 8 bits, then 8 bits for the font and 8 for the alignment.

In a binary file the 32-bit number 1 stands before the time steps and shows the byte order.

## Open questions and notes

A reader outside Gmsh wasn't searched for.

## Sources

- [Gmsh: reference manual, section on the legacy formats](http://gmsh.info/doc/texinfo/gmsh.html)
