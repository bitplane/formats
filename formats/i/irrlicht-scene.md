---
id: irrlicht-scene
name: "Irrlicht scene (IRR)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["irr"]
mime_types: []
platforms: []
developers: ["Nikolaus Gebhardt"]
first_released: "2006"
date_basis: "sourced: the list of changes names it in version 1.1, August 2006"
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

# Irrlicht scene (IRR)

The scene files of the free game engine Irrlicht: a tree of nodes as XML, with positions, lights, cameras and materials. Meshes and textures are separate files.

## How to recognise it

XML with the root element `irr_scene`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Irrlicht | reads and writes them |
| Assimp | reads them, with the meshes that they name |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Irrlicht: the reader and writer](https://github.com/zaki/irrlicht/blob/97472da9c22ae4a49dfcefb9da5156601fa6a82a/source/Irrlicht/CSceneManager.cpp)
- [Assimp: the reader](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/Irr/IRRLoader.cpp)
- [Assimp: materials](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/Irr/IRRShared.cpp)
- [Irrlicht: list of changes](https://github.com/zaki/irrlicht/blob/97472da9c22ae4a49dfcefb9da5156601fa6a82a/changes.txt)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Irrlicht static mesh (IRRMESH)](../i/irrlicht-mesh.md): a mesh of the same engine

## Technical specification

| Element | Contents |
|---|---|
| `irr_scene` | settings of the scene, then nodes |
| `node` | a node, with an attribute `type`: `mesh`, `octTree`, `cube`, `sphere`, `skyBox`, `camera`, `light`, `terrain`, `billBoard`, `empty`, … |
| `attributes` | the settings of a node |
| `materials` | one `attributes` block for each material |
| `animators` | one `attributes` block for each animation |
| `userData` | data of the game itself |

Nodes may be nested. A setting is an element that has its type as its name, with the attributes `name` and `value`: for example `vector3d` with the name `Position` and three numbers with commas between them. Other types are `float`, `int`, `bool`, `string`, `enum`, `color` and `texture`.

A colour is eight hexadecimal digits: opacity, red, green, blue. A rotation is three angles in degrees.

## Open questions and notes

The list of kinds of nodes isn't complete, and a game can add its own.

## Sources

- [Irrlicht: the reader and writer](https://github.com/zaki/irrlicht/blob/97472da9c22ae4a49dfcefb9da5156601fa6a82a/source/Irrlicht/CSceneManager.cpp)
- [Assimp: the reader](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/Irr/IRRLoader.cpp)
- [Assimp: materials](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/Irr/IRRShared.cpp)
- [Irrlicht: list of changes](https://github.com/zaki/irrlicht/blob/97472da9c22ae4a49dfcefb9da5156601fa6a82a/changes.txt)
