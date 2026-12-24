---
id: flyff-o3d
name: "FlyFF model (O3D)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["o3d"]
mime_types: []
platforms: ["Windows"]
developers: ["Gala Lab"]
first_released: "<=2004"
date_basis: "sourced limit: the year of the game"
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

# FlyFF model (O3D)

Figures and objects of the online game Flyff (Fly for Fun). A file can hold several forms of a model for different distances.

## How to recognise it

There is no mark. The first byte is the length of the name of the file, and the name follows with each byte changed by XOR 0xCD.

## Versions and variants

The version stands after the name. Files with version 22 or higher have two more points in the header.

## What opens it

| Program | What it does |
|---|---|
| o3d-to-json | script in TypeScript that takes the meshes out; part of its project was written with AI |
| Noesis | a plug-in reads only the header |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Script [`o3d-to-json`](https://github.com/ed3ath/flyff-web-mmo/blob/7986e75c884174892edc98cc2151df7fcda331fd/tools/src/o3d-to-json/index.ts) of a fan project
- Plug-in for Noesis: [`fmt_flyff_o3d.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_flyff_o3d.py)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Google O3D scene](../g/google-o3d.md): another format with O3D in its name

## Technical specification

Numbers have the low byte first. Without other notes a number has 4 bytes, and a point has 3 floating-point numbers.

1. Length of the name (1 byte), the name (XOR 0xCD).
2. Version, a number for the model.
3. Two points, four from version 22 on, whose use is not known.
4. Two floating-point numbers for moving the texture, 16 empty bytes.
5. Smallest and largest corner of the box.
6. A floating-point number, the number of frames of the movement.
7. Number of marked points, then the points.
8. 1 if a mesh for collisions follows, then that mesh.
9. 1 if there are several forms for different distances.
10. Number of bones. If it isn't 0: a matrix for each, an inverse matrix for each, the movement if the file has one, and a number.
11. A size, the number of objects, the objects.

**Object:** its kind (the low 16 bits; 1 stands for a mesh moved by bones), the number of bones it uses and their numbers, its number, the number of its parent (if that isn't -1, the kind of the parent follows), a matrix of 16 floating-point numbers, the mesh.

**Mesh:** the box (6 floating-point numbers), three marks, 28 empty bytes, then four counts: points, corner points, triangles, indices. After that:

| Part | Size of one |
|---|---|
| points | 12 bytes |
| corner points | 32 bytes: position, normal, texture coordinates; 44 bytes in a mesh moved by bones, with two weights and the bones between position and normal |
| indices | 2 bytes |
| number of the point for each corner point | 2 bytes |
| if a mark of 4 bytes isn't 0: a number for each point | 4 bytes |
| if a mark of 4 bytes isn't 0: number of materials, and the materials | 68 bytes in the form of Direct3D 9, length of the name of the texture (4 bytes), the name |
| number of blocks, and the blocks | 136 bytes: first corner point, number of triangles, material, effect, strength, number of bones used, 28 bone numbers |

## Open questions and notes

- The script stops after the first form of a model and doesn't read movements.
- Other readers on the web follow the program of the game line by line; they weren't used for this page.

## Sources

- Date: <https://en.wikipedia.org/wiki/Flyff>
- [`o3d-to-json`](https://github.com/ed3ath/flyff-web-mmo/blob/7986e75c884174892edc98cc2151df7fcda331fd/tools/src/o3d-to-json/index.ts)
- [`fmt_flyff_o3d.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_flyff_o3d.py)
