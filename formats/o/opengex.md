---
id: opengex
name: "Open Game Engine Exchange (OpenGEX)"
also_known_as: ["OGEX"]
kinds: ["3D model or scene", "animation"]
extensions: ["ogex"]
mime_types: ["model/vnd.opengex"]
platforms: ["any"]
developers: ["Eric Lengyel"]
first_released: "2013"
date_basis: "sourced: the year the format was created, as its own site says"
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

# Open Game Engine Exchange (OpenGEX)

OpenGEX is a text format to bring scenes from a modelling program into a game engine. Eric Lengyel designed it for his C4 Engine and published it as an open format with a complete specification. It holds a tree of nodes, meshes with skins and morphs, materials, lights, cameras and animation. The text follows a general syntax by the same author, OpenDDL.

## How to recognise it

A text file with structures such as `Metric (key = "distance") {float {1}}`, `GeometryNode $node1` and `GeometryObject $geometry1`. There is no fixed first line.

## Versions and variants

The specification has had the versions 1.0, 1.1, 2.0 and 3.0; its appendix lists the changes.

## What opens it

| Program | What it does |
|---|---|
| C4 Engine | reads it |
| assimp | has a reader |
| OpenGEX | the author's own code: a reader to build upon, and exporters for 3ds Max and Maya |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OpenGEX specification](https://opengex.org/opengex-spec.pdf): version 3.0
- [OpenGEX.cpp](https://github.com/EricLengyel/OpenGEX/blob/20c525da2ac7aeb1e0639c7fe1f3c70d2d19b363/Importer/OpenGEX/OpenGEX.cpp): the author's reader
- [Example.ogex](https://github.com/EricLengyel/OpenGEX/blob/20c525da2ac7aeb1e0639c7fe1f3c70d2d19b363/Importer/OpenGEX/Example.ogex): a small scene
- [OpenGEXImporter.cpp](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/OpenGEX/OpenGEXImporter.cpp) of assimp

## Samples

The [example](https://github.com/EricLengyel/OpenGEX/blob/20c525da2ac7aeb1e0639c7fe1f3c70d2d19b363/Importer/OpenGEX/Example.ogex) in the author's repository.

## Original software

- [Open Game Engine Exchange](https://github.com/EricLengyel/OpenGEX/tree/20c525da2ac7aeb1e0639c7fe1f3c70d2d19b363) (Eric Lengyel): the author's repository
- [C4 Engine](https://c4engine.com/) (Terathon): the site of the game engine by the same author

## Related formats

- [COLLADA](../c/collada.md) is the exchange format the author found too unreliable. His site compares both, and [glTF](../g/gltf.md) too.

## Technical specification

**Syntax.** A structure has a type, possibly a name that begins with `$` (known everywhere) or `%` (known only nearby), possibly properties in round brackets, and its content in braces. Numbers stand in lists with a type: `float[3] { {0, 0, 1}, {1, 0, 0} }`. `ref {$geometry1}` points to another structure.

| Structure | Content |
|---|---|
| `Metric` | unit of length, angle and time, the axes, and the colour space |
| `Node`, `BoneNode`, `GeometryNode`, `LightNode`, `CameraNode` | the tree of the scene |
| `GeometryObject`, `LightObject`, `CameraObject` | the things the nodes show |
| `Mesh` | a mesh, with `VertexArray`, `IndexArray` and `Skin` |
| `Transform`, `Translation`, `Rotation`, `Scale` | place of a node |
| `Material` | with `Color`, `Param`, `Spectrum` and `Texture` |
| `Animation` | with `Track`, `Time`, `Value` and `Key` |

**Units.** The numbers of `Metric` turn lengths into metres, angles into radians and time into seconds. Each is 1 if it is missing. `up` is `"y"` or `"z"`, and `"z"` if it is missing. `forward` is one of the six directions, `"x"` if it is missing.

**Meshes.** `primitive` tells what the indexes make, triangles if it is missing. The corners of a front face run counter-clockwise, unless `front` is `"cw"`. An `IndexArray` can belong to one material. Indexes count from 0.

**Matrices.** A matrix has 16, 12, 9, 6 or 4 numbers, column by column. With fewer than 16 the rest is as in the unit matrix. A quaternion has the order x, y, z, w. Several transformations in a node are multiplied in the order of the file.

**Animation.** A `Track` changes one named transformation. Times and values each have a kind of curve, `linear` if none is named; `bezier` is another. Values can also be `constant` or `tcb`.

## Open questions and notes

- The repository has a reader by the author himself, so only assimp is an independent one. It was compared for the names of the structures only.

## Sources

- Date: <https://opengex.org/>
- [OpenGEX specification](https://opengex.org/opengex-spec.pdf)
- [OpenGEX.cpp](https://github.com/EricLengyel/OpenGEX/blob/20c525da2ac7aeb1e0639c7fe1f3c70d2d19b363/Importer/OpenGEX/OpenGEX.cpp)
- [Example.ogex](https://github.com/EricLengyel/OpenGEX/blob/20c525da2ac7aeb1e0639c7fe1f3c70d2d19b363/Importer/OpenGEX/Example.ogex)
- [OpenGEXImporter.cpp](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/OpenGEX/OpenGEXImporter.cpp)
