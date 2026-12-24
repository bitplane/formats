---
id: milkshape-3d-model
name: "MilkShape 3D model"
also_known_as: ["MS3D", "MilkShape 3D ASCII"]
kinds: ["3D model or scene", "animation"]
extensions: ["ms3d", "txt"]
mime_types: []
platforms: ["Windows"]
developers: ["chUmbaLum sOft"]
first_released: ""
date_basis: ""
registry_ids:
  just_solve: "MilkShape_ASCII"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "date"]
---

# MilkShape 3D model

MilkShape 3D by Mete Ciragan is a small modelling program for Windows, first made for the figures of Half-Life. Many people who changed games around the year 2000 used it, because it could write the formats of dozens of games. Its own binary format is MS3D: points, triangles in groups, materials, and a skeleton with its movement. The program also reads and writes the same things as plain text.

## How to recognise it

A binary file starts with the ten letters `MS3D000000`, followed by the 32-bit number 4. A text file normally starts with the line `// MilkShape 3D ASCII`, and has lines such as `Meshes: 1`, `Materials: 1` and `Bones: 0`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| MilkShape 3D | the original program, for Windows |
| Assimp | open library; reads binary files of version 4 |
| Blender | old versions such as 2.49 came with scripts that read both kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Mete Ciragan: description of the binary format, version 1.4.0, as a C header](https://paulbourke.net/dataformats/ms3d/ms3dspec.h)
- [Assimp: the reader for binary files](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/MS3D/MS3DLoader.cpp)
- [Blender 2.49: script for binary files](https://github.com/blender/blender/blob/00f3356d5f4c1705829a959961e4812d7c9a7821/release/scripts/ms3d_import.py)
- [Blender 2.49: script for text files](https://github.com/blender/blender/blob/00f3356d5f4c1705829a959961e4812d7c9a7821/release/scripts/ms3d_import_ascii.py)

## Samples

None recorded yet.

## Original software

The maker's site with the program: <http://chumba.ch/chumbalum-soft/ms3d/index.html>.

## Related formats

- [Quake MDL](../q/quake-mdl.md): one of the game formats the program can write

## Technical specification

**Binary files.** Numbers are little-endian, and nothing is padded. After the ten letters and the version (32 bits) come five lists. Each starts with a 16-bit count.

**Point (15 bytes):**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | flags: 1 selected, 2 hidden, 4 selected (second), 8 changed |
| 1 | 12 | position, 3 floats |
| 13 | 1 | number of the bone, or -1 for none |
| 14 | 1 | how often the point is used |

**Triangle (70 bytes):**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | flags |
| 2 | 6 | numbers of the three points, counted from 0 (16 bits each) |
| 8 | 36 | a normal for each corner (3 × 3 floats) |
| 44 | 12 | texture coordinate s of the three corners |
| 56 | 12 | texture coordinate t of the three corners |
| 68 | 1 | smoothing group, 1 to 32 |
| 69 | 1 | number of the group |

**Group:** flags (1 byte), name (32 bytes), number of triangles (16 bits), the numbers of these triangles (16 bits each), number of the material (1 byte, -1 for none).

**Material (361 bytes):**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 32 | name |
| 32 | 16 | ambient colour, 4 floats |
| 48 | 16 | diffuse colour |
| 64 | 16 | specular colour |
| 80 | 16 | colour of its own light |
| 96 | 4 | shininess, 0 to 128 (float) |
| 100 | 4 | transparency, 0 to 1 (float) |
| 104 | 1 | mode |
| 105 | 128 | file name of the picture |
| 233 | 128 | file name of the picture for transparency |

Before the last list there are three values: frames per second (float), current time (float) and number of frames (32 bits).

**Joint:** flags (1 byte), name (32 bytes), name of the parent (32 bytes), rotation (3 floats), position (3 floats), number of rotation keys and number of position keys (16 bits each); then the keys, first those for rotation. A key is a time in seconds and three floats. The angles are for x, y and z in this order; both readers named above treat them as radians.

At most 8192 points, 16384 triangles, 128 groups, 128 materials and 128 joints are allowed.

**Newer files have further parts.** A 32-bit number 1 starts the comments: for groups, for materials, for joints and one for the whole model. Then a 32-bit number from 1 to 3 starts more data per point: three further bones and three weights, one byte each; numbers 2 and 3 add 4 and 8 more bytes.

**Text files.** Lines with `//` and empty lines are skipped. The parts are:

| Line | What follows |
|---|---|
| `Frames: n`, `Frame: n` | length of the movement and current frame |
| `Meshes: n` | for each mesh: name in quotation marks, flags, material; the points as `flags x y z u v bone`; the normals; the triangles as `flags`, three points, three normals, smoothing group. Each of the three lists has its count on a line of its own |
| `Materials: n` | name, four colours with four numbers each, shininess, transparency, two file names in quotation marks |
| `Bones: n` | name, parent, `flags x y z rx ry rz`, then the keys for position and for rotation, each list with its count |

Points and normals are counted from 0 and start again in each mesh. The position keys come first here, but last in a binary file.

## Open questions and notes

The comment in the C header calls the version number 3, while Assimp and Blender's script accept only 4.

The limits of the weights aren't clear: Assimp divides them by 255.

Just Solve gives the year 2000 for the text format. The program itself is older, but no source with its first year was found.

## Sources

- [Just Solve the File Format Problem: MilkShape ASCII](http://fileformats.archiveteam.org/wiki/MilkShape_ASCII)
- [Maker's page about the program](http://chumba.ch/chumbalum-soft/ms3d/index.html)
- [Mete Ciragan: description of the binary format, version 1.4.0, as a C header](https://paulbourke.net/dataformats/ms3d/ms3dspec.h)
- [Assimp: the reader for binary files](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/MS3D/MS3DLoader.cpp)
- [Blender 2.49: script for binary files](https://github.com/blender/blender/blob/00f3356d5f4c1705829a959961e4812d7c9a7821/release/scripts/ms3d_import.py)
- [Blender 2.49: script for text files](https://github.com/blender/blender/blob/00f3356d5f4c1705829a959961e4812d7c9a7821/release/scripts/ms3d_import_ascii.py)
