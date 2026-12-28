---
id: orbiter-mesh
name: "Orbiter mesh"
also_known_as: ["MSH", "MSHX1"]
kinds: ["3D model or scene"]
extensions: ["msh"]
mime_types: []
platforms: ["Windows"]
developers: ["Martin Schweiger"]
first_released: "<=2000"
date_basis: "sourced limit: the year of the first release of the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Orbiter mesh

A model of a spacecraft, building or other object for Orbiter, a free simulator of space flight. The file is text.

## How to recognise it

The first line is `MSHX1`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Orbiter | the simulator, open source since 2021 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Orbiter Developer Manual: the mesh file](https://github.com/orbitersim/orbiter/blob/263bf5d3f753cb04d70f22b6e9e93c8256602d44/Doc/Orbiter%20Developer%20Manual/MESH.tex)
- [Orbiter: the code that reads and writes meshes](https://github.com/orbitersim/orbiter/blob/263bf5d3f753cb04d70f22b6e9e93c8256602d44/Src/Orbiter/Mesh.cpp)

## Samples

- [Meshes of Orbiter](https://github.com/mschweiger/orbiter/tree/d25b9d8ee93114e2ea1649aac8675239ba9721d8/Meshes): files such as [`ISS.msh`](https://github.com/mschweiger/orbiter/blob/d25b9d8ee93114e2ea1649aac8675239ba9721d8/Meshes/ISS.msh) and [`Carina_cradle.msh`](https://github.com/mschweiger/orbiter/blob/d25b9d8ee93114e2ea1649aac8675239ba9721d8/Meshes/Carina_cradle.msh)

## Original software

- [Orbiter Space Flight Simulator](https://archive.org/details/Orbiter_-_Space_Flight_Simulator) (Martin Schweiger, Windows): `orbiter100830.zip`
- [Orbiter, source](https://github.com/mschweiger/orbiter/tree/d25b9d8ee93114e2ea1649aac8675239ba9721d8): the author's repository

## Related formats

- [Gmsh mesh (MSH)](../g/gmsh-mesh.md): another format with the same ending

## Technical specification

A semicolon starts a comment. The parts follow each other in this order:

1. `MSHX1`
2. `GROUPS` and the number of groups, then the groups
3. `MATERIALS` and their number, all the names, then the materials
4. `TEXTURES` and their number, then the file names. The textures are [DDS](../d/directdraw-surface.md) pictures.

A **group** has these lines:

| Line | Meaning |
|---|---|
| `LABEL` name | a name for the program code of the craft |
| `MATERIAL` n | number of the material, counted from 1; 0 is plain white |
| `TEXTURE` n | number of the texture, counted from 1; 0 is none |
| `TEXWRAP` U, V or UV | the texture is wrapped around in this direction |
| `NONORMAL` | the points have no normals |
| `FLAG` f | bits, which the program reads as a hexadecimal number: 1 no shadow on the ground, 2 not drawn, 4 no lighting, 8 and 16 ways to blend, 32 for trees and fences |
| `GEOM` points triangles | the two counts. The points and triangles follow, one on each line. |

Only `GEOM` is needed. A group without a material or texture takes that of the group before it.

A point is x, y, z, then the normal, then the texture position u, v. A triangle is three numbers of points, counted from 0.

A **material** is the line `MATERIAL` with the name, followed by four lines: diffuse, ambient, specular and emissive colour. Each has red, green, blue and opacity from 0 to 1. The specular line can have a fifth number for the size of the highlight.

The axes are left-handed: x to the right, y up, z forward. The unit is the metre. Triangles are seen from the side on which their corners run clockwise.

## Open questions and notes

The program also knows the lines `ZBIAS`, `FLIP`, `STATIC` and `DYNAMIC` in a group, which the manual doesn't name.

No independent reader was searched for.

## Sources

- Date: <https://en.wikipedia.org/wiki/Orbiter_(simulator)>
- [Orbiter Developer Manual: the mesh file](https://github.com/orbitersim/orbiter/blob/263bf5d3f753cb04d70f22b6e9e93c8256602d44/Doc/Orbiter%20Developer%20Manual/MESH.tex)
- [Orbiter: the code that reads and writes meshes](https://github.com/orbitersim/orbiter/blob/263bf5d3f753cb04d70f22b6e9e93c8256602d44/Src/Orbiter/Mesh.cpp)
