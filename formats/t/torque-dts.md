---
id: torque-dts
name: "Torque and Tribes 2 DTS shape"
also_known_as: ["Three Space Shape", "DTS"]
kinds: ["3D model or scene"]
extensions: ["dts", "dsq"]
mime_types: []
platforms: ["Windows", "Linux", "Classic Mac OS", "macOS"]
developers: ["Dynamix", "GarageGames"]
first_released: "<=2001"
date_basis: "sourced limit: the year of Tribes 2, whose engine became the Torque engine"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Torque and Tribes 2 DTS shape

DTS files hold the figures, vehicles, weapons and buildings of games made with the Torque Game Engine and of its ancestor, the engine of Tribes 2. A shape has a tree of nodes, meshes in several levels of detail, materials and movements. Movements can also come in separate DSQ files that several shapes share.

## How to recognise it

There is no identifier. The first two bytes hold the version, a small number such as 24 to 28. The next three numbers of 32 bits are sizes that must rise in a sensible way: the third is not smaller than the second, and the first is the largest.

## Versions and variants

The engine reads versions 19 and later. Some steps:

| Version | Change |
|---|---|
| 22 | separate scales for the nodes; normals also as one byte |
| 23 | skins are ordinary meshes |
| 24 | ground frames in a list of their own |
| 26 | second texture coordinate and colours for corners; numbers of corners with 32 bits |
| 27 | corners also as one finished block |
| 29 | the main block is scrambled |

## What opens it

| Program | What it does |
|---|---|
| Torque3D | the engine; its source code is public |
| io_scene_dts | add-on for Blender that reads and writes DTS and DSQ |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [tsShape.cpp](https://github.com/TorqueGameEngines/Torque3D/blob/3178c7b62dbf6b6843a816c46cb45ee22e3c24d6/Engine/source/ts/tsShape.cpp) and [tsMesh.cpp](https://github.com/TorqueGameEngines/Torque3D/blob/3178c7b62dbf6b6843a816c46cb45ee22e3c24d6/Engine/source/ts/tsMesh.cpp) of the engine Torque3D: the reader
- [DtsShape.py](https://github.com/qoh/io_scene_dts/blob/de5d6e197589ca9b4e73f1ac8a1057df7614f0c4/DtsShape.py) and [DtsTypes.py](https://github.com/qoh/io_scene_dts/blob/de5d6e197589ca9b4e73f1ac8a1057df7614f0c4/DtsTypes.py) of the add-on for Blender

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Quake III MD3](../q/quake-3-md3.md) does the same job in games of that time.

## Technical specification

All numbers are little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | version |
| 2 | 2 | version of the exporter |
| 4 | 4 | length of the main block, in words of 4 bytes |
| 8 | 4 | start of the 16-bit part, in the same words |
| 12 | 4 | start of the 8-bit part, in the same words |
| 16 | … | main block |
|  | 4 | number of sequences (movements), then the sequences |
|  | … | list of materials |

**The main block** is unusual. It consists of three streams: all 32-bit numbers, then all 16-bit numbers, then all bytes. The reader takes each value from the stream of its size. Control values are strewn in to notice errors: at each of these places every stream has one, counting 0, 1, 2 and so on.

The 32-bit stream begins with the counts:

1. nodes, objects, decals, sub-shapes, animated materials
2. rotations, shifts and the three kinds of scales for the movements (version 22 and later)
3. ground frames (version 24 and later)
4. object states, decal states, triggers, detail levels, meshes
5. skins (only before version 23), names
6. smallest visible size and its detail level

Then come the radius, the radius around the upright axis, the centre and the bounding box, and after that the lists.

| List | Numbers for each entry |
|---|---|
| nodes | 5: name, parent, and three that the engine fills in |
| objects | 6: name, number of meshes, first mesh, node, and two that the engine fills in |
| detail levels | 7 before version 26: name, sub-shape, number of the mesh within the object, size on the screen, and three more |
| object states | 3: visibility, frame, texture frame |
| triggers | 2: state, place in time |

A **rotation** is a quaternion of four signed 16-bit numbers in the order x, y, z, w, where 32767 stands for 1. A shift is three 32-bit floats. The names are texts ended by a zero byte in the 8-bit stream.

**Mesh.** It begins with its type: 0 ordinary, 1 skin, 2 decal, 3 sorted, 4 empty. Then follow the numbers of frames, the mesh whose data it shares (or −1), bounding box, centre, radius, corners, texture coordinates, normals, primitives and the numbers of the corners. A primitive has a start, a length and a number whose top bits give the kind: triangles, strip (0x40000000) or fan (0x80000000). Bit 0x20000000 says that it uses numbers of corners, 0x10000000 that it has no material, and the low 28 bits name the material.

A **skin** has in addition its corners at rest, a matrix for each bone and the list of weights.

**Sequence.** Name, flags, number of key frames, length in seconds, priority, and the places where its values begin in the shared lists. Bit sets then say which nodes and objects it moves. Flag 8 means that it is added to another movement, 16 that it repeats.

## Open questions and notes

- The add-on turns the sign of w when it reads a quaternion, because Blender turns the other way round from the engine.
- Version 29 scrambles the main block by exclusive or with 256 bytes that repeat. They aren't the same in every game: the engine works them out from the game's name (`TORQUE_APP_NAME`) followed by the password of its archives. A number starts at 5381, and for each letter it is multiplied by 33 and combined with the letter by exclusive or. Then, for each of the 256 bytes, it is multiplied by 1664525, 1013904223 is added, and bits 16 to 23 are the byte. All with 32 bits. See `compressionKey` in [tsShape.cpp](https://github.com/TorqueGameEngines/Torque3D/blob/3178c7b62dbf6b6843a816c46cb45ee22e3c24d6/Engine/source/ts/tsShape.cpp).
- The file layout before version 19, which the older Tribes games use, is different and not described here.

## Sources

- Date: <https://en.wikipedia.org/wiki/Tribes_2>
- [tsShape.cpp](https://github.com/TorqueGameEngines/Torque3D/blob/3178c7b62dbf6b6843a816c46cb45ee22e3c24d6/Engine/source/ts/tsShape.cpp)
- [tsMesh.cpp](https://github.com/TorqueGameEngines/Torque3D/blob/3178c7b62dbf6b6843a816c46cb45ee22e3c24d6/Engine/source/ts/tsMesh.cpp)
- [DtsShape.py](https://github.com/qoh/io_scene_dts/blob/de5d6e197589ca9b4e73f1ac8a1057df7614f0c4/DtsShape.py)
- [DtsTypes.py](https://github.com/qoh/io_scene_dts/blob/de5d6e197589ca9b4e73f1ac8a1057df7614f0c4/DtsTypes.py)
