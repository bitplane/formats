---
id: 3d-studio-3ds
name: "3D Studio scene (3DS, PRJ, MLI)"
also_known_as: ["3DS", "3D Studio mesh", "3D Studio project", "3D Studio material library"]
kinds: ["3D model or scene"]
extensions: ["3ds", "prj", "mli"]
mime_types: ["application/x-3ds", "image/x-3ds"]
platforms: ["DOS", "Windows"]
developers: ["Autodesk"]
first_released: "<=1990"
date_basis: "sourced limit: files on the disks of [3D Studio Release 1](https://archive.org/details/3dstudio-1-0), September 1990"
registry_ids:
  just_solve: "3DS"
  pronom: ["fmt/978"]
  wikidata: ["Q4545331"]
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# 3D Studio scene (3DS, PRJ, MLI)

The binary files of 3D Studio for DOS, the program before 3D Studio MAX. They hold meshes, materials, lights, cameras and animation. For years 3DS was the format that almost every 3D program could read. Three kinds of file share one structure: scenes (`.3ds`), projects (`.prj`) and material libraries (`.mli`).

## How to recognise it

| Bytes at the start | Kind |
|---|---|
| `4D 4D` | scene, `.3ds` |
| `3D C2` | project, `.prj` |
| `AA 3D` | material library, `.mli` |

The four bytes after that are the length of the whole file. Some TIFF files also start with `4D 4D`, but there the next byte is 0 and the fourth is 42.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Assimp | reads scenes and projects; its documents don't name material libraries |
| Blender | version 2.49 had a reader and a writer in Python |
| Irrlicht | reads meshes and materials |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Jim Pitts and others: 3D-Studio File Format, revision 0.91, June 1996](https://paulbourke.net/dataformats/3ds/)
- [Robin Fercoq and others: 3D-Studio Material-Library File Format, revision 0.25, May 1996](http://www.martinreddy.net/gfx/3d/MLI.spec)
- [Assimp: list of the chunks](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/3DS/3DSHelper.h)
- [Assimp: the reader](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/3DS/3DSLoader.cpp)
- [Irrlicht: another reader](https://github.com/zaki/irrlicht/blob/97472da9c22ae4a49dfcefb9da5156601fa6a82a/source/Irrlicht/C3DSMeshFileLoader.cpp)
- [Blender 2.49: the reader](https://github.com/blender/blender/blob/00f3356d5f4c1705829a959961e4812d7c9a7821/release/scripts/3ds_import.py)
- [Just Solve the File Format Problem: 3DS](http://fileformats.archiveteam.org/wiki/3DS)
- [Wikipedia: .3ds](https://en.wikipedia.org/wiki/.3ds)

Both format descriptions were worked out by users, not written by Autodesk.

## Samples

- [3D Studio Release 1](https://archive.org/details/3dstudio-1-0): scenes of September 1990 in `DISK6/MESHES` of `3ds1_0.zip`, such as `ADBLOCK.3DS` and `CHOPPER.3DS`, and the material libraries `3DS.MLI` and `TUTORIAL.MLI` in `DISK3/MATLIBS`
- [3D Studio Release 3](https://archive.org/details/3ds3studio): the projects `TUT6.PRJ` and `TUT16.PRJ` in `3ds3/PROJECTS` of `3ds3.zip`, scenes in `3ds3/MESHES` and libraries in `3ds3/MATLIBS`
- [3D Studio Release 4](https://archive.org/details/autodesk-3-d-studio-4.1c-3.5): scenes in the folder `MESHES` of `3DSTUDIO.ZIP`

## Original software

- [3D Studio Release 1](https://archive.org/details/3dstudio-1-0), Autodesk, 1990, for DOS
- [3D Studio Release 3](https://archive.org/details/3ds3studio), for DOS
- [3D Studio Release 4](https://archive.org/details/autodesk-3-d-studio-4.1c-3.5), for DOS

None of them was opened for this page.

## Related formats

- [3D Studio 2D shape](../0-9/3d-studio-2d-shape.md): outlines from the same program
- [3D Studio MAX ASCII export (ASE)](../0-9/3d-studio-max-ase.md): the text export of 3D Studio MAX

## Technical specification

All numbers are little-endian. The file is a tree of chunks:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | kind of chunk |
| 2 | 4 | length, with these six bytes and with all chunks inside |
| 6 |  | data, then chunks inside |

An unknown chunk can be skipped by its length. One kind may have data and chunks inside, so a reader has to know the size of the data.

**Upper levels**

| Chunk | Meaning |
|---|---|
| `4D4D` `C23D` `3DAA` | the whole file |
| `0002` | version |
| `3D3D` | the scene: meshes and materials |
| `B000` | the animation |
| `0100` | scale of the scene, a float |
| `1100` `1200` `2100` | name of a background picture, background colour, ambient light |
| `AFFF` | a material |
| `4000` | an object: a name that ends with a zero, then `4100` (mesh), `4600` (light) or `4700` (camera) |

**Mesh**

| Chunk | Meaning |
|---|---|
| `4110` | points: count (16 bits), then x, y and z as floats |
| `4111` | flags for each point: count, then 16 bits each |
| `4120` | triangles: count (16 bits), then three point numbers, counted from 0, and flags, 16 bits each |
| `4130` | inside `4120`: name of a material, count, numbers of the triangles that have it |
| `4150` | inside `4120`: 32 bits per triangle, one bit for each smoothing group |
| `4140` | texture coordinates: count, then u and v for each point |
| `4160` | 12 floats: the directions of the object's own x, y and z axes, and its origin |
| `4170` | settings of the standard mapping: planar, cylindrical or spherical |

As counts are 16 bits long, a mesh has at most 65,535 points and 65,535 triangles. The corners run counter-clockwise, seen from outside. In the flags of a triangle, bits 0 to 2 tell which edges are visible: C to A, B to C, A to B. The points are stored with the matrix in `4160` already applied.

**Light and camera.** A light has its position, then chunks: `4610` spotlight (target, inner and outer angle in degrees), `4620` off, `465B` strength, `4659` and `465A` range. A camera has its position, its target, a bank angle in degrees, and a number for the lens.

**Material**

| Chunk | Meaning |
|---|---|
| `A000` | name |
| `A010` `A020` `A030` | ambient, diffuse and specular colour |
| `A040` `A041` | size and strength of the highlight |
| `A050` | transparency |
| `A081` `A085` | has two sides; drawn as wires |
| `A100` | shading: 1 flat, 2 Gouraud, 3 Phong, 4 metal |
| `A200` `A204` `A210` `A220` `A230` `A33C` `A33D` | maps: texture, specular, opacity, reflection, bump, shininess, glow |

Inside a map, `A300` has the file name, `A351` flags, `A354` and `A356` the scale, `A358` and `A35A` the offset, and `A35C` the angle in degrees.

Colours are chunks too: `0010` has three floats, `0011` three bytes for red, green and blue. `0012` and `0013` are the same without gamma. Percentages are `0030` (16 bits) or `0031` (float).

**Animation.** `B008` has the first and last frame. `B002` is the track of a mesh, `B003` and `B004` of a camera and its target, `B005` to `B007` of lights and their targets. Inside a track:

| Chunk | Meaning |
|---|---|
| `B010` | name of the object, two flags of 16 bits, and the number of the parent, or `FFFF` for none |
| `B013` | pivot |
| `B020` `B021` `B022` | keys for position, rotation and scale |
| `B030` | number of this track |

A list of keys starts with ten bytes of flags and other things, then the number of keys (32 bits). Each key has its frame (32 bits) and 16 bits of flags. Each of the five lowest flags adds one float: tension, continuity, bias, ease to, ease from. Then come the values. A rotation is an angle in radians and an axis.

A material library is the main chunk `3DAA` with `AFFF` chunks in it, the same ones as in a scene.

## Open questions and notes

- The description says that a camera ends with its lens. Assimp treats the number as an angle of view in degrees.
- The description isn't sure about `B020` and guesses that it is the pivot. In the readers it is the position, and the pivot is `B013`.
- The main chunk `C23D` of a project comes from Assimp's list. What else a project may hold wasn't found.
- 3D Studio could also write a scene as text, with the ending `.asc`. Paul Bourke has [a short example](https://paulbourke.net/dataformats/asc/). It has lines like `Vertex 0: X:… Y:… Z:…` and `Face 0: A:0 B:2 C:3`.

## Sources

- [Jim Pitts and others: 3D-Studio File Format, revision 0.91, June 1996](https://paulbourke.net/dataformats/3ds/)
- [Robin Fercoq and others: 3D-Studio Material-Library File Format, revision 0.25, May 1996](http://www.martinreddy.net/gfx/3d/MLI.spec)
- [Assimp: list of the chunks](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/3DS/3DSHelper.h)
- [Assimp: the reader](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/3DS/3DSLoader.cpp)
- [Irrlicht: another reader](https://github.com/zaki/irrlicht/blob/97472da9c22ae4a49dfcefb9da5156601fa6a82a/source/Irrlicht/C3DSMeshFileLoader.cpp)
- [Blender 2.49: the reader](https://github.com/blender/blender/blob/00f3356d5f4c1705829a959961e4812d7c9a7821/release/scripts/3ds_import.py)
- [Just Solve the File Format Problem: 3DS](http://fileformats.archiveteam.org/wiki/3DS)
- [Wikipedia: .3ds](https://en.wikipedia.org/wiki/.3ds)
