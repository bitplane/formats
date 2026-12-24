---
id: irrlicht-mesh
name: "Irrlicht static mesh (IRRMESH)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["irrmesh"]
mime_types: []
platforms: []
developers: ["Nikolaus Gebhardt"]
first_released: "2007"
date_basis: "sourced: new in Irrlicht 1.4, 30 November 2007"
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

# Irrlicht static mesh (IRRMESH)

A single mesh with its materials as XML, from the free game engine Irrlicht. It has no animation.

## How to recognise it

XML with the root element `mesh` and the name space `http://irrlicht.sourceforge.net/IRRMESH_09_2007`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Irrlicht | reads and writes them |
| Assimp | reads them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Irrlicht: the writer](https://github.com/zaki/irrlicht/blob/97472da9c22ae4a49dfcefb9da5156601fa6a82a/source/Irrlicht/CIrrMeshWriter.cpp)
- [Irrlicht: the reader](https://github.com/zaki/irrlicht/blob/97472da9c22ae4a49dfcefb9da5156601fa6a82a/source/Irrlicht/CIrrMeshFileLoader.cpp)
- [Assimp: the reader](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/Irr/IRRMeshLoader.cpp)
- [Irrlicht: list of changes](https://github.com/zaki/irrlicht/blob/97472da9c22ae4a49dfcefb9da5156601fa6a82a/changes.txt)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Irrlicht scene (IRR)](../i/irrlicht-scene.md): a whole scene of the same engine

## Technical specification

The root element has `version="1.0"`. Then come a `boundingBox` with the attributes `minEdge` and `maxEdge`, and one `buffer` for each material. A buffer has four parts:

1. its own `boundingBox`
2. `material`: settings in the same form as in a scene
3. `vertices` with the attributes `type` and `vertexCount`, one line of text for each point
4. `indices` with the attribute `indexCount`: the corners of the triangles, counted from 0

A line for a point has position (three numbers), normal (three), colour (eight hexadecimal digits: opacity, red, green, blue) and texture coordinates (two). What follows depends on the type:

| Type | More numbers |
|---|---|
| `standard` | none |
| `2tcoords` | a second pair of texture coordinates |
| `tangents` | tangent (three numbers) and binormal (three) |

## Open questions and notes

The writer puts a remark near the start that gives the number of materials.

## Sources

- [Irrlicht: the writer](https://github.com/zaki/irrlicht/blob/97472da9c22ae4a49dfcefb9da5156601fa6a82a/source/Irrlicht/CIrrMeshWriter.cpp)
- [Irrlicht: the reader](https://github.com/zaki/irrlicht/blob/97472da9c22ae4a49dfcefb9da5156601fa6a82a/source/Irrlicht/CIrrMeshFileLoader.cpp)
- [Assimp: the reader](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/Irr/IRRMeshLoader.cpp)
- [Irrlicht: list of changes](https://github.com/zaki/irrlicht/blob/97472da9c22ae4a49dfcefb9da5156601fa6a82a/changes.txt)
