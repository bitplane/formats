---
id: fbx
name: "FBX"
also_known_as: ["Filmbox", "Kaydara FBX", "Autodesk FBX"]
kinds: ["3D model or scene", "animation"]
extensions: ["fbx"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["Kaydara", "Autodesk"]
first_released: "1996"
date_basis: "sourced: the first files, which came with Filmbox 1.5"
registry_ids:
  just_solve: "FBX"
  pronom: ["fmt/1009", "fmt/1010"]
  wikidata: ["Q3063041"]
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# FBX

FBX carries models, skeletons, materials, cameras, lights and above all animation from one 3D program to another. It began as the file of Filmbox, a program by the Canadian company Kaydara for recording motion capture, which became MotionBuilder. Autodesk has owned the format since 2006. There is no public specification: the owner offers a closed library, and what is known about the files was worked out by others.

## How to recognise it

The binary form begins with the text `Kaydara FBX Binary`, two spaces and the bytes `00 1A 00`. The text form has no fixed start; near the top is a block `FBXHeaderExtension: {`.

## Versions and variants

There is a text form and a binary form, with the same tree of records in both. The version is a number such as 6100, 7300, 7400 or 7500, to be read as 6.1, 7.3, 7.4 and 7.5. From 7500 on, the binary form uses 64-bit numbers in the head of a record.

## What opens it

| Program | What it does |
|---|---|
| Blender | has an importer and an exporter in Python; it reads only the binary form and writes version 7400 |
| assimp | reads the text and the binary form, versions 7.1 to 7.4 for certain; it refuses older ones and may try newer ones |

Autodesk's own programs and the closed FBX SDK are the reference.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FBX, at Just Solve the File Format Problem](http://fileformats.archiveteam.org/wiki/FBX): a description of the binary form by Alexander Gessler, from 2013
- [parse_fbx.py](https://github.com/blender/blender/blob/a51f293548adba0dda086f5771401e8d8ab66227/scripts/addons_core/io_scene_fbx/parse_fbx.py), [encode_bin.py](https://github.com/blender/blender/blob/a51f293548adba0dda086f5771401e8d8ab66227/scripts/addons_core/io_scene_fbx/encode_bin.py) and [fbx_utils.py](https://github.com/blender/blender/blob/a51f293548adba0dda086f5771401e8d8ab66227/scripts/addons_core/io_scene_fbx/fbx_utils.py) of Blender 4.2: reader, writer and constants
- [FBXBinaryTokenizer.cpp](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/FBX/FBXBinaryTokenizer.cpp), [FBXMeshGeometry.cpp](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/FBX/FBXMeshGeometry.cpp) and [FBXConverter.cpp](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/FBX/FBXConverter.cpp) of assimp: a second reader
- [FBX, at Wikipedia](https://en.wikipedia.org/wiki/FBX): the history

## Samples

- The disc of MotionBuilder 2010, linked below, has samples in `ClipArt/Characters`, for example `Aragor.fbx` (9,616,688 bytes), `BBallPlayer.fbx` (2,880,992 bytes), `Beast.fbx` (19,303,840 bytes) and `DogSkeleton.fbx` (5,986,624 bytes)

## Original software

- [MotionBuilder 5.1](https://archive.org/details/motionbuilder51): 2003, Kaydara
- [MotionBuilder 7](https://archive.org/details/motionbuilder7): 2005, Alias
- [MotionBuilder 7.5 Professional](https://archive.org/details/autodesk-motion-builder-7.5): 20 March 2006, Autodesk, disc image
- [MotionBuilder 2010](https://archive.org/details/Autodesk_MotionBuilder_2010_727B1-05A001-P301A_Autodesk_Inc._2009): 2009, Autodesk, disc image
- [FBX plug-ins of Kaydara](https://archive.org/details/KaydaraFBXPlugins): 2003, for 3ds Max, Maya, Softimage and LightWave, `FBXPlugins367.exe` (5,281,202 bytes)

No copy of Filmbox, the first program, was found among the titles of archive.org.

## Related formats

- [COLLADA](../c/collada.md) and [glTF](../g/gltf.md) are open formats for the same task.
- [Blender file](../b/blender-blend.md) is the working file of a program that reads and writes FBX.

## Technical specification

**Tree.** A file is a tree of records. Each record has a name, a list of properties and possibly records inside it. The text form writes it as `Name: property, property {` … `}`. The usual records at the top are `FBXHeaderExtension`, `GlobalSettings`, `Documents`, `Definitions`, `Objects` and `Connections`. `Objects` holds the meshes, nodes, materials, animation curves and so on, each with a number. `Connections` says which object belongs to which.

**Binary form.** All numbers are little-endian. The head:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 21 | `Kaydara FBX Binary`, two spaces and a zero byte |
| 21 | 2 | `1A 00` |
| 23 | 4 | version, 7300 for 7.3 |

A record, up to version 7400:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | where the record ends, counted from the start of the file |
| 4 | 4 | number of properties |
| 8 | 4 | length of all properties in bytes |
| 12 | 1 | length of the name |
| 13 | n | name |
|  |   | properties, then the records inside |

From version 7500 on, the first three numbers have 8 bytes each. A record that holds others closes its list with an empty record: 13 zero bytes, or 25 from version 7500 on. The list at the top ends the same way. A footer follows it. Its purpose is not known; Blender writes fixed bytes there.

**Properties.** Each begins with a letter.

| Letter | Value |
|---|---|
| `C`, `B` | one byte, true or false |
| `Y` | signed 16-bit number |
| `I` | signed 32-bit number |
| `L` | signed 64-bit number |
| `F`, `D` | 32-bit and 64-bit floating-point number |
| `S`, `R` | text and raw bytes: a 32-bit length, then the bytes |
| `b`, `c`, `i`, `l`, `f`, `d` | a list of such values |

A list has three 32-bit numbers in front: how many values, the packing and the length of the packed data. Packing 0 is none, 1 is zlib.

**Meshes.** `Vertices` is a list of X, Y and Z. `PolygonVertexIndex` lists the corners of all polygons one after the other, counted from 0. The last corner of each polygon is stored with all bits inverted, so index 5 becomes −6. Normals, texture coordinates and materials are in layers. `MappingInformationType` tells whether a layer has one value per corner, point or polygon. `ReferenceInformationType` is `Direct` or `IndexToDirect`; the second has a list of indexes besides the values.

**Units.** `GlobalSettings` names the axis that points up (`UpAxis`, 0 to 2 for X, Y and Z, with a sign), the one to the front and the one to the side, and a scale factor for lengths. Times are whole numbers in units of 1/46186158000 of a second.

## Open questions and notes

- What the footer means is open.
- The description at Just Solve says that a file starts with an empty record at the top. Blender and assimp read the first real record straight after the head.
- Blender's reader also takes a property `Z` for a signed byte. The other sources do not have it.
- Versions before 6.0 were not looked at.

## Sources

- Date: <https://en.wikipedia.org/wiki/FBX>
- [FBX, at Just Solve the File Format Problem](http://fileformats.archiveteam.org/wiki/FBX)
- [parse_fbx.py](https://github.com/blender/blender/blob/a51f293548adba0dda086f5771401e8d8ab66227/scripts/addons_core/io_scene_fbx/parse_fbx.py)
- [encode_bin.py](https://github.com/blender/blender/blob/a51f293548adba0dda086f5771401e8d8ab66227/scripts/addons_core/io_scene_fbx/encode_bin.py)
- [fbx_utils.py](https://github.com/blender/blender/blob/a51f293548adba0dda086f5771401e8d8ab66227/scripts/addons_core/io_scene_fbx/fbx_utils.py)
- [FBXBinaryTokenizer.cpp](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/FBX/FBXBinaryTokenizer.cpp)
- [FBXMeshGeometry.cpp](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/FBX/FBXMeshGeometry.cpp)
- [FBXConverter.cpp](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/FBX/FBXConverter.cpp)
- [FBX, at Wikipedia](https://en.wikipedia.org/wiki/FBX)
