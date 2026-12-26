---
id: misfit-model-3d-mm3d
name: "Misfit Model 3D model"
also_known_as: ["MM3D", "Maverick Model 3D model"]
kinds: ["3D model or scene"]
extensions: ["mm3d"]
mime_types: []
platforms: ["Linux", "Windows", "macOS"]
developers: ["Kevin Worcester"]
first_released: "<=2009"
date_basis: "period in which Kevin Worcester developed Misfit Model 3D, as given by the site of Maverick Model 3D; the year of the file format itself was not found; between 2004 and 2009"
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

# Misfit Model 3D model

MM3D is the own format of Misfit Model 3D, an editor for low-polygon models of games with skeletons and frame animations. Maverick Model 3D is the continued program and keeps the format. A file is a list of blocks. A table at the front says where each block starts, and a program that meets a block it does not know can keep it and write it back.

## How to recognise it

The file starts with the eight letters `MISFIT3D`, followed by the version in two bytes, the greater one first (`01 07` for version 1.7).

## Versions and variants

| Version | What was added |
|---|---|
| 1.4 | meta data, background pictures, smoothness angles; text is UTF-8 |
| 1.6 | points, weighted influences, texture projections, frame animations of points |
| 1.7 | flags that say whether an animation repeats (by Maverick Model 3D) |

## What opens it

| Program | What it does |
|---|---|
| Maverick Model 3D | reads and writes the format; free program for Linux, Windows and macOS |
| Misfit Model 3D | the original program, no longer developed |
| three-mm3d | loader for the three.js library, for the main blocks |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- The program's own help has a full description of the format, version 1.7: [Misfit MM3D file format](https://github.com/clover-moe/mm3d/blob/193203eabb8eee5648389e559175b7eb1ba7e1d7/doc/html/olh_mm3dformat.htm).
- The code that reads and writes the files: [mm3dfilter.cc](https://github.com/clover-moe/mm3d/blob/193203eabb8eee5648389e559175b7eb1ba7e1d7/src/libmm3d/mm3dfilter.cc).
- An independent reader in JavaScript: [mm3d.js of three-mm3d](https://github.com/kdrnic/three-mm3d/blob/6385d0262086dcb1869b90b297ea0b8dde85a5fe/mm3d.js).

## Samples

None recorded yet.

## Original software

[Maverick Model 3D](https://clover.moe/mm3d) is offered free of charge with its source code by its maintainer Zack Middleton.

## Related formats

[MilkShape 3D](../m/milkshape-3d-model.md), [MD2](../q/quake-2-md2.md) and [OBJ](../w/wavefront-obj.md) are among the formats the same program reads.

## Technical specification

All numbers are stored low byte first. Floating point numbers have 32 bits. Counting starts at 0.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | `MISFIT3D` |
| 8 | 1 | major version, 1 |
| 9 | 1 | minor version, 7 at present |
| 10 | 1 | flags of the model, 0 |
| 11 | 1 | number of entries in the table of blocks |

Each entry of the table has 6 bytes: a 16-bit type and the 32-bit position of the block, counted from the start of the file. In the type, bit `8000` (hexadecimal) says that all elements of the block have the same size. Bit `4000` marks a block that was kept by a program that did not understand it, so that its contents may no longer fit the rest. The last entry has the type `3FFF`, and its position is the size of the file.

A block with elements of equal size starts with 16 bits of flags, the 32-bit number of elements and the 32-bit size of one element. The other blocks start with the flags and the number, and each element has its own 32-bit size in front.

| Type | Block | Size of elements |
|---|---|---|
| `1001` | meta data | varies |
| `0101` | groups | varies |
| `0141` | textures inside the file; described as never used | varies |
| `0142` | names of outside textures | varies |
| `0161` | materials | varies |
| `016C` | triangles of the texture projections | varies |
| `0191` | background pictures | varies |
| `0301` | skeleton animations | varies |
| `0321` | frame animations | varies |
| `0326` | frame animations of points | varies |
| `8001` | vertices | equal |
| `8021` | triangles | equal |
| `8026` | normals of triangles | equal |
| `8041` | joints | equal |
| `8046` | vertex and its joint | equal |
| `8061` | points | equal |
| `8106` | smoothness angles | equal |
| `8121` | texture coordinates | equal |
| `8146` | weighted influences | equal |
| `8168` | texture projections | equal |

### Mesh

- **Vertex:** 16 bits of flags (1 hidden, 2 selected, 4 may stand without a triangle) and three floats.
- **Triangle:** 16 bits of flags and three 32-bit vertex numbers.
- **Normals:** flags, number of the triangle, and nine floats for its three corners.
- **Texture coordinates:** flags, number of the triangle, the three horizontal values, then the three vertical values. The origin is the lower left corner.
- **Group:** flags, name ending with a zero byte, number of triangles, their numbers, one byte of smoothness (0 to 255) and the 32-bit material, `FFFFFFFF` for none.
- **Smoothness angle:** 32-bit group and one byte with the angle.

### Materials

A material has 16 bits of flags, the 32-bit number of a texture, a name ending with zero, four groups of four floats (ambient, diffuse, specular and emissive colour) and one float for the shininess. The lowest four bits of the flags are 0 for a texture in an outside file and 15 for no texture. Bit 4 stops the texture from repeating in the horizontal direction, bit 5 in the vertical direction. An outside texture is flags and a file name with backslashes.

### Skeleton and animation

- **Joint:** 16 bits of flags, 40 bytes of name, 32-bit parent (-1 for none), three floats of rotation in radians and three floats of position. Both count from the parent.
- **Vertex and joint:** 32-bit vertex, 32-bit joint. This is the older form for one joint per vertex.
- **Weighted influence:** one byte for the kind of target (0 vertex, 2 point), 32-bit number of the target, 32-bit joint, one byte for the way the weight is found (0 set by hand, 1 automatic, 2 the rest), one signed byte with the weight from 0 to 100; the weights of a vertex are divided by their sum.
- **Skeleton animation:** flags (bit 0: repeats, since version 1.7), name ending with zero, frames per second as a float, number of frames; for each frame a 32-bit number of keys, and for each key the 32-bit joint, one byte (0 rotation, 1 translation) and three floats.
- **Frame animation:** the same head, then for each frame three floats for every vertex of the model.
- **Points in a frame animation:** flags, number of the animation, number of frames, then three floats of rotation and three of position for each frame and point.

### Points, pictures and projections

- **Point:** flags, 40 bytes of name, 32-bit type 0, 32-bit joint, three floats of rotation, three of position.
- **Background picture:** flags, one byte for the view (0 front, 1 back, 2 left, 3 right, 4 top, 5 bottom), a float with the scale, three floats with the centre, and the file name.
- **Texture projection:** flags, 40 bytes of name, 32-bit type (0 cylinder, 1 sphere), three floats each for the position, the upward direction and the seam, then the smallest and largest texture coordinates.

## Open questions and notes

- The help text contradicts itself on the bits 4 and 5 of a material: one sentence says that a set bit repeats the texture, the table says that it stops the repeating. The program's code does the latter.
- According to the help, versions of Maverick Model 3D before 1.3.13 wrote the number of materials where the number of outside textures belongs.

## Sources

- [Misfit MM3D file format](https://github.com/clover-moe/mm3d/blob/193203eabb8eee5648389e559175b7eb1ba7e1d7/doc/html/olh_mm3dformat.htm)
- [mm3dfilter.cc](https://github.com/clover-moe/mm3d/blob/193203eabb8eee5648389e559175b7eb1ba7e1d7/src/libmm3d/mm3dfilter.cc)
- [mm3d.js of three-mm3d](https://github.com/kdrnic/three-mm3d/blob/6385d0262086dcb1869b90b297ea0b8dde85a5fe/mm3d.js)
