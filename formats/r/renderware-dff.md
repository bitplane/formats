---
id: renderware-dff
name: "RenderWare model (DFF)"
also_known_as: ["RenderWare clump", "DFF file"]
kinds: ["3D model or scene"]
extensions: ["dff"]
mime_types: []
platforms: ["Windows", "PlayStation 2", "Xbox", "GameCube", "PlayStation Portable"]
developers: ["Criterion Software"]
first_released: ">=1993"
date_basis: "sourced limit: the year of the engine; the format belongs to its version 3"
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

# RenderWare model (DFF)

Models of games made with the engine RenderWare 3, best known from Grand Theft Auto III, Vice City and San Andreas. A file is a tree of chunks. It holds frames, which form the skeleton, and pieces of geometry with materials. The pictures are in separate [texture dictionaries](../r/renderware-txd.md).

## How to recognise it

The file begins with `10 00 00 00`, the chunk of a clump. Then come the length of the rest and the version. Some games put another chunk before it, for example `2B` for moving textures.

## Versions and variants

- The number of the version stands in every chunk. The layout changed after 3.3 and with 3.4.
- Consoles have a native form of the geometry, made for the graphics chip. A flag marks it, and the data stand in a chunk of their own (1296).
- Rockstar added chunks of its own to the games of the series Grand Theft Auto.
- The older RenderWare 2 has [a script language in text form](../r/renderware-script-rwx.md).

## What opens it

| Program | What it does |
|---|---|
| librw | open rebuild of the engine's library; reads and writes DFF, also the native forms of PlayStation 2, Xbox and some others |
| DragonFF | add-on for Blender; imports and exports the models of the series Grand Theft Auto |
| Noesis | shows DFF files of the game Chinese Paladin 5 with a plug-in |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- librw: [`base.cpp`](https://github.com/aap/librw/blob/18532c2e13efbc1aa43f0b00b4459831f9414de0/src/base.cpp) and [`rwbase.h`](https://github.com/aap/librw/blob/18532c2e13efbc1aa43f0b00b4459831f9414de0/src/rwbase.h) for the chunks, [`clump.cpp`](https://github.com/aap/librw/blob/18532c2e13efbc1aa43f0b00b4459831f9414de0/src/clump.cpp), [`frame.cpp`](https://github.com/aap/librw/blob/18532c2e13efbc1aa43f0b00b4459831f9414de0/src/frame.cpp), [`geometry.cpp`](https://github.com/aap/librw/blob/18532c2e13efbc1aa43f0b00b4459831f9414de0/src/geometry.cpp), [`geoplg.cpp`](https://github.com/aap/librw/blob/18532c2e13efbc1aa43f0b00b4459831f9414de0/src/geoplg.cpp), [`skin.cpp`](https://github.com/aap/librw/blob/18532c2e13efbc1aa43f0b00b4459831f9414de0/src/skin.cpp), [`hanim.cpp`](https://github.com/aap/librw/blob/18532c2e13efbc1aa43f0b00b4459831f9414de0/src/hanim.cpp)
- DragonFF: [`dff.py`](https://github.com/Parik27/DragonFF/blob/d17450e7b694044b3c23232f3d5300f9d5e2732a/gtaLib/dff.py)
- Plug-in for Noesis: [`fmt_ChinesePaladin5_dff.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_ChinesePaladin5_dff.py)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [RenderWare TXD](../r/renderware-txd.md) has the textures
- [RenderWare script (RWX)](../r/renderware-script-rwx.md) is the text format of the earlier version

## Technical specification

Numbers have the low byte first and 4 bytes unless something else is said.

**Chunks.** Each has a header of 12 bytes: kind, length of the contents without the header, version. The upper half of the version's number holds the version, the lower half a build number. If the upper half is 0, the number is an old one such as `310` in hexadecimal for 3.1. Otherwise it is unpacked like this: bits 22 to 31 of the number are added to 3.0 as bits 8 to 17, and bits 16 to 21 become the lowest 6 bits. The result is read in hexadecimal: `34003` stands for 3.4.0.3.

| Kind | Contents |
|---|---|
| 1 | plain values of the chunk above (Struct) |
| 2 | text |
| 3 | extensions; chunks within it can be skipped if they are not known |
| 6, 7, 8 | texture, material, list of materials |
| 14 | list of frames |
| 15, 26 | geometry, list of geometries |
| 16 | clump, the whole model |
| 18, 5 | light, camera |
| 20 | atomic: joins a frame and a geometry |
| 278 | weights for the bones |
| 286 | skeleton |
| 288 | effects of a material |
| 1294 | indices in the order in which they are drawn |
| 1296 | geometry in the form of a console |
| 39,056,126 | name of a frame, by Rockstar |

**Clump.** The values are the number of atomics, of lights and of cameras; the last two only after version 3.3. Then come the list of frames, from 3.4 on the list of geometries, the atomics, lights, cameras and an extension.

**Frames.** The number of frames, then 56 bytes for each: the axes right, up and at, the position (3 floating-point numbers each), the number of the parent or −1, and flags. After these values stands one extension for each frame. In the games of the series Grand Theft Auto it has the name.

**Geometry.** The values are:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | flags |
| 4 | 4 | number of triangles |
| 8 | 4 | number of corner points |
| 12 | 4 | number of shapes for morphing, 1 as a rule |

Before version 3.4 three floating-point numbers for ambient, specular and diffuse light follow. Unless the flag for the native form is set, these lists come next:

1. colours of the corner points, if flag 8 is set: red, green, blue, opacity, one byte each;
2. for each set of texture coordinates two floating-point numbers for every corner point;
3. triangles, 8 bytes each, four numbers of 2 bytes: second corner, first corner, material, third corner.

For each shape: a sphere around it (centre and radius), two numbers that say whether positions and normals follow, the positions, the normals (3 floating-point numbers each).

| Flag | Meaning |
|---|---|
| 1 | the indices in chunk 1294 form strips |
| 2 | has positions |
| 4 | has one set of texture coordinates |
| 8 | has colours |
| 16 | has normals |
| 32 | is lit |
| 64 | the colour of the material changes the picture |
| 128 | has two sets of texture coordinates |
| 0x01000000 | native form |

Bits 16 to 23 give the number of sets of texture coordinates. If they are 0, the flags 4 and 128 decide.

**Materials.** The list has the number of materials and for each −1, or the number of an earlier material that is used again. A material has a number, its colour (red, green, blue, opacity), a number, whether it has a texture, and from version 3.4 on the three values for light. A texture has a value for filter and edges, and two texts: the name of the picture and the name of the picture with the opacity.

**Atomic.** Number of the frame, number of the geometry, flags, a number. Before version 3.4 the geometry stands in the atomic itself, and its number is missing.

**Drawing order (1294).** 0 for triangles or 1 for strips, the number of parts, the number of all indices. For each part the number of its indices, the material, and the indices with 4 bytes each.

**Weights (278).** One byte each: number of bones, of used bones, of weights for a corner point, and one that is not used. Then the list of the used bones (one byte each), 4 bones for each corner point (one byte each), 4 weights for each (floating-point numbers), and for each bone a matrix of 16 floating-point numbers that leads from the model to the bone. In old files the second number is 0; the list of used bones is missing there, and `AD DE AD DE` stands before every matrix.

## Open questions and notes

- librw and DragonFF agree in everything described here.
- Kind 11 is a world, the engine's form for whole levels. It uses the same chunks but isn't described here.

## Sources

- Date: <https://en.wikipedia.org/wiki/RenderWare>
- [`base.cpp`](https://github.com/aap/librw/blob/18532c2e13efbc1aa43f0b00b4459831f9414de0/src/base.cpp)
- [`rwbase.h`](https://github.com/aap/librw/blob/18532c2e13efbc1aa43f0b00b4459831f9414de0/src/rwbase.h)
- [`clump.cpp`](https://github.com/aap/librw/blob/18532c2e13efbc1aa43f0b00b4459831f9414de0/src/clump.cpp)
- [`frame.cpp`](https://github.com/aap/librw/blob/18532c2e13efbc1aa43f0b00b4459831f9414de0/src/frame.cpp)
- [`geometry.cpp`](https://github.com/aap/librw/blob/18532c2e13efbc1aa43f0b00b4459831f9414de0/src/geometry.cpp)
- [`geoplg.cpp`](https://github.com/aap/librw/blob/18532c2e13efbc1aa43f0b00b4459831f9414de0/src/geoplg.cpp)
- [`skin.cpp`](https://github.com/aap/librw/blob/18532c2e13efbc1aa43f0b00b4459831f9414de0/src/skin.cpp)
- [`hanim.cpp`](https://github.com/aap/librw/blob/18532c2e13efbc1aa43f0b00b4459831f9414de0/src/hanim.cpp)
- [`dff.py`](https://github.com/Parik27/DragonFF/blob/d17450e7b694044b3c23232f3d5300f9d5e2732a/gtaLib/dff.py)
- [`fmt_ChinesePaladin5_dff.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_ChinesePaladin5_dff.py)
