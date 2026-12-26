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
needs: ["date"]
---

# FlyFF model (O3D)

Figures and objects of the online game Flyff (Fly for Fun). A file can hold several forms of a model for different distances.

## How to recognise it

There is no mark. The first byte is the length of the name of the file, and the name follows with each byte changed by XOR 0xCD.

## Versions and variants

The version stands after the name. Files with version 22 or higher have two more points in the header. From version 21 on, marks for each frame can stand at the end.

## What opens it

| Program | What it does |
|---|---|
| o3d-to-json | script in TypeScript that takes the meshes out; part of its project was written with AI |
| Noesis | a plug-in reads only the header |
| The game itself | [`Object3D.cpp`](https://github.com/domz1/SourceFlyFF/blob/ce4897376fb9949fea768165c898c3e17c84607c/Program/_Common/Object3D.cpp) reads the whole file |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Program code of the game: [`Object3D.cpp`](https://github.com/domz1/SourceFlyFF/blob/ce4897376fb9949fea768165c898c3e17c84607c/Program/_Common/Object3D.cpp), [`Object3D.h`](https://github.com/domz1/SourceFlyFF/blob/ce4897376fb9949fea768165c898c3e17c84607c/Program/_Common/Object3D.h) for the models and [`Bone.cpp`](https://github.com/domz1/SourceFlyFF/blob/ce4897376fb9949fea768165c898c3e17c84607c/Program/_Common/Bone.cpp) for bones and movements
- [Flyff-v21](https://github.com/NukeZero/Flyff-v21/tree/611bac981d6ab08843166fc1d5bb3b70c53b58c2): a later version of the same code, with the maker's tools and an exporter for 3ds Max 2009 (not read for this page)
- Script [`o3d-to-json`](https://github.com/ed3ath/flyff-web-mmo/blob/7986e75c884174892edc98cc2151df7fcda331fd/tools/src/o3d-to-json/index.ts) of a fan project
- Plug-in for Noesis: [`fmt_flyff_o3d.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_flyff_o3d.py)

## Samples

The models are in the installed game, see below.

## Original software

- [Flyff USA Setup 051103](https://archive.org/details/flyff-usa-setup.-051103)
- [Flyff, Korean client of 19 March 2024](https://archive.org/details/flyff-20240319)

Both are at the Internet Archive. None of them was opened for this page.

## Related formats

- [Google O3D scene](../g/google-o3d.md): another format with O3D in its name

## Technical specification

Numbers have the low byte first. Without other notes a number has 4 bytes, and a point has 3 floating-point numbers.

1. Length of the name (1 byte), the name (XOR 0xCD).
2. Version, a number for the model.
3. Two points, four from version 22 on. The game calls them forces.
4. Two floating-point numbers for moving the texture, 16 empty bytes.
5. Smallest and largest corner of the box.
6. A floating-point number for the speed of the movement between two frames, the number of frames.
7. Number of marked points, then the points.
8. 1 if a mesh for collisions follows, then that mesh.
9. 1 if there are three forms for different distances, otherwise there is one.
10. Number of bones. If it isn't 0: a matrix for each, an inverse matrix for each, the movement if the file has one (the number of frames isn't 0), and a number that says whether all bones fit into the graphics card at once (28).
11. The number of objects in all forms.
12. For each form: the number of objects, and the objects.
13. From version 21 on: a number. If it is the number of frames, 12 bytes for each frame follow: marks for a hit (1), a sound (2) or a shaking of the ground (4), the number of the sound, and a floating-point number for the frame.

If the file has a movement, one follows the mesh of each object of kind 0: 1 if the object moves, and then for each frame a turn (4 floating-point numbers) and a place (3).

**Movement of the bones:** for each bone the length of its name (4 bytes), the name, an inverse matrix, a matrix and the number of its parent. Then a number for the memory needed. Then for each bone 1 and a turn and a place for each frame, or another number and one matrix if it doesn't move.

**Object:** its kind (the low 16 bits; 1 stands for a mesh moved by bones), the number of bones it uses and their numbers, its number, the number of its parent (if that isn't -1, the kind of the parent follows), a matrix of 16 floating-point numbers, the mesh.

**Mesh:** the box (6 floating-point numbers), three marks (partly transparent, bumps, rigid), 28 empty bytes, then four counts: points, corner points, triangles, indices. After that:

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

- The script stops after the first form of a model and doesn't read movements. Those parts come from the program code of the game.
- The code on GitHub is not marked as released by the maker.

## Sources

- [`Object3D.cpp`](https://github.com/domz1/SourceFlyFF/blob/ce4897376fb9949fea768165c898c3e17c84607c/Program/_Common/Object3D.cpp), [`Object3D.h`](https://github.com/domz1/SourceFlyFF/blob/ce4897376fb9949fea768165c898c3e17c84607c/Program/_Common/Object3D.h), [`Bone.cpp`](https://github.com/domz1/SourceFlyFF/blob/ce4897376fb9949fea768165c898c3e17c84607c/Program/_Common/Bone.cpp)
- Date: <https://en.wikipedia.org/wiki/Flyff>
- [`o3d-to-json`](https://github.com/ed3ath/flyff-web-mmo/blob/7986e75c884174892edc98cc2151df7fcda331fd/tools/src/o3d-to-json/index.ts)
- [`fmt_flyff_o3d.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_flyff_o3d.py)
