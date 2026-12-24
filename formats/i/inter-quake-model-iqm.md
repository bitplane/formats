---
id: inter-quake-model-iqm
name: "Inter-Quake Model (IQM)"
also_known_as: ["IQM", "Inter-Quake Export", "IQE"]
kinds: ["3D model or scene"]
extensions: ["iqm", "iqe"]
mime_types: []
platforms: ["independent"]
developers: ["Lee Salzman"]
first_released: "2010"
date_basis: "sourced: the date of version 1 in the description, 20 April 2010"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Inter-Quake Model (IQM)

IQM holds a model with skeleton and movements for games. Its author made it for engines related to Quake, as a free format that can hold meshes, bones and animations in one file and can be passed to the graphics chip almost as it is. A text form, IQE, serves as input for the converter.

## How to recognise it

The file begins with the 16 bytes `INTERQUAKEMODEL` and a zero byte, followed by the version number 2.

## Versions and variants

- **Version 1**, of 20 April 2010.
- **Version 2**, of 31 May 2011: stores all four numbers of a rotation instead of three. The common form.
- **IQE**: text form for exporters.

## What opens it

| Program | What it does |
|---|---|
| IQM development kit | converter, demo programs and an add-on for Blender, by the author |
| assimp | library that reads the meshes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [iqm.txt](https://github.com/lsalzman/iqm/blob/1077b9c195a7f76f9b26266562f6e36bb4d5dac9/iqm.txt): the description by the author
- [iqm.cpp](https://github.com/lsalzman/iqm/blob/1077b9c195a7f76f9b26266562f6e36bb4d5dac9/iqm.cpp): the author's converter
- [IQMImporter.cpp](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/IQM/IQMImporter.cpp) of assimp

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [MD2 model (Quake II)](../q/quake-2-md2.md), [Quake III MD3](../q/quake-3-md3.md) and [MD5 mesh and animation](../m/md5-mesh-and-animation.md) are the formats of the Quake family.

## Technical specification

All numbers are little-endian. Offsets count from the start of the file. An offset is 0 if there is no such data.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 16 | `INTERQUAKEMODEL` and a zero byte |
| 16 | 4 | version, 2 |
| 20 | 4 | length of the file |
| 24 | 4 | flags |
| 28 | 8 | length and offset of the texts |
| 36 | 8 | number and offset of the meshes |
| 44 | 12 | number of corner arrays, number of corners, offset of the list of arrays |
| 56 | 12 | number of triangles, offset of the triangles, offset of the neighbours |
| 68 | 8 | number and offset of the joints |
| 76 | 8 | number and offset of the poses |
| 84 | 8 | number and offset of the animations |
| 92 | 16 | number of frames, values for each frame, offset of the frames, offset of the bounding boxes |
| 108 | 8 | length and offset of the comment |
| 116 | 8 | number and offset of the extensions |

- **Mesh** (24 bytes): name, material, first corner, number of corners, first triangle, number of triangles. Names are places in the block of texts.
- **Corner array** (20 bytes): what it holds, flags, kind of number, how many of them for each corner, offset. The kinds of content are 0 place, 1 texture coordinate, 2 normal, 3 tangent, 4 numbers of the bones, 5 weights, 6 colour. Values from 16 on point to a name of the maker's own.
- **Triangle** (12 bytes): three numbers of corners. They count over the whole file, not from the start of the mesh.
- **Joint** (48 bytes): name, parent or a negative number, shift, rotation as a quaternion x, y, z, w, scale. All relative to the parent.
- **Pose** (88 bytes): parent, a mask of the ten channels that move, and an offset and a factor for each channel. The channels are shift (3), rotation (4) and scale (3).
- **Animation** (20 bytes): name, first frame, number of frames, frames per second, flags. Flag 1 means that it repeats.

A **frame** has one 16-bit number for each channel whose bit is set in the mask. The value is offset + number × factor. A channel without the bit has the value of its offset.

## Open questions and notes

- Assimp checks that a triangle only uses corners of its own mesh, which confirms that the numbers count over the whole file.

## Sources

- Date: <https://github.com/lsalzman/iqm/blob/1077b9c195a7f76f9b26266562f6e36bb4d5dac9/iqm.txt>
- [iqm.txt](https://github.com/lsalzman/iqm/blob/1077b9c195a7f76f9b26266562f6e36bb4d5dac9/iqm.txt)
- [iqm.cpp](https://github.com/lsalzman/iqm/blob/1077b9c195a7f76f9b26266562f6e36bb4d5dac9/iqm.cpp)
- [IQMImporter.cpp](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/IQM/IQMImporter.cpp)
