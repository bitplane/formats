---
id: gltf
name: "glTF"
also_known_as: ["GL Transmission Format", "GLB", "Binary glTF"]
kinds: ["3D model or scene"]
extensions: ["gltf", "glb"]
mime_types: ["model/gltf+json", "model/gltf-binary"]
platforms: ["independent"]
developers: ["Khronos Group"]
first_released: "2015"
date_basis: "sourced: the release of version 1.0 on 19 October 2015"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# glTF

glTF is an open format for passing scenes with models, materials and movement to programs that show them, above all in web browsers. The scene is described in JSON. Corners, triangles and key frames lie beside it as plain binary data, laid out so that a graphics chip can take them without conversion. The Khronos Group publishes the specification; version 2.0 is also an ISO/IEC standard.

## How to recognise it

A `.glb` file begins with `glTF` (67 6C 54 46). A `.gltf` file is JSON with an object `asset` that has a `version`.

## Versions and variants

- **glTF 1.0**: objects are named with strings, and materials are described with techniques and shaders.
- **glTF 2.0**: objects are numbered, and materials use metal and roughness values. Not compatible with 1.0.
- **Binary glTF 1**: an extension to glTF 1.0 with its own 20-byte header.
- **Binary glTF 2** (GLB): part of glTF 2.0, built from chunks.
- Extensions such as `KHR_…` and `EXT_…` add functions. A file lists the ones it uses.

## What opens it

| Program | What it does |
|---|---|
| Blender | reads and writes glTF 2.0 |
| three.js | reads and writes glTF 2.0 in the browser |
| assimp | library that reads both versions |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [glTF 2.0 Specification](https://github.com/KhronosGroup/glTF/blob/748284ce8a88a147e7369ac404963d561a80b44f/specification/2.0/Specification.adoc) by the Khronos Group
- [KHR_binary_glTF](https://github.com/KhronosGroup/glTF/blob/748284ce8a88a147e7369ac404963d561a80b44f/extensions/1.0/Khronos/KHR_binary_glTF/README.md): the binary form of version 1.0

## Samples

The Khronos Group keeps a [collection of sample models](https://github.com/KhronosGroup/glTF-Sample-Assets).

## Original software

None recorded yet.

## Related formats

- [VRM avatar](../v/vrm.md) and [3D Tiles tile files](../0-9/3d-tiles.md) are built on it.
- [three.js JSON model](../t/three-js-json-model.md) had the same task in three.js before.
- [COLLADA](../c/collada.md) comes from the same group and is meant for exchange between editors.

## Technical specification

**JSON part.** The file has lists named `scenes`, `nodes`, `meshes`, `accessors`, `bufferViews`, `buffers`, `materials`, `textures`, `images`, `samplers`, `skins`, `animations` and `cameras`. The parts refer to each other by position in these lists, counted from 0.

- A **buffer** is a run of bytes: a separate file (often `.bin`), a `data:` address in the JSON, or the binary chunk of a `.glb` file.
- A **buffer view** is a piece of a buffer.
- An **accessor** says how the numbers in a view are to be read.

| `componentType` | Number |
|---|---|
| 5120 | signed byte |
| 5121 | unsigned byte |
| 5122 | signed 16 bits |
| 5123 | unsigned 16 bits |
| 5125 | unsigned 32 bits |
| 5126 | 32-bit float |

The `type` of an accessor is `SCALAR`, `VEC2`, `VEC3`, `VEC4`, `MAT2`, `MAT3` or `MAT4`. With `normalized`, whole numbers stand for fractions. Everything is little-endian.

A mesh has one or more primitives. Each has accessors for `POSITION`, `NORMAL`, `TANGENT`, `TEXCOORD_0`, `COLOR_0`, `JOINTS_0`, `WEIGHTS_0` and so on, and usually one with the numbers of the corners.

**Conventions of version 2.0:**

- The axes are right-handed. +Y is up, and the front of a model faces +Z.
- Lengths are in metres, angles in radians.
- Matrices are stored column by column.
- Quaternions are in the order x, y, z, w.
- Triangles are seen from the front counter-clockwise, unless the matrix of the node mirrors them.
- Texture coordinate (0, 0) is the upper left corner of the picture. Pictures are PNG or JPEG.

**GLB, version 2:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `glTF` |
| 4 | 4 | version, 2 |
| 8 | 4 | length of the whole file |

Then follow the chunks. Each has the length of its data (4 bytes, a multiple of 4), its type (4 bytes) and the data. The first chunk is `JSON`, filled up with spaces. The second, if there is one, is `BIN` with a zero byte, and is the first buffer of the scene.

**Binary glTF, version 1:** `glTF`, version 1, length of the file, length of the JSON text, and a number for the form of the text, which is always 0. The JSON text follows at byte 20. The binary data begin at the next multiple of 4, and the JSON calls them `binary_glTF`.

## Open questions and notes

- The material model, animation and compression extensions are described in full in the specification and only named here.

## Sources

- Date: <https://en.wikipedia.org/wiki/GlTF>
- [glTF 2.0 Specification](https://github.com/KhronosGroup/glTF/blob/748284ce8a88a147e7369ac404963d561a80b44f/specification/2.0/Specification.adoc)
- [KHR_binary_glTF](https://github.com/KhronosGroup/glTF/blob/748284ce8a88a147e7369ac404963d561a80b44f/extensions/1.0/Khronos/KHR_binary_glTF/README.md)
