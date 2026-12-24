---
id: xgl
name: "XGL model"
also_known_as: ["ZGL"]
kinds: ["3D model or scene"]
extensions: ["xgl", "zgl"]
mime_types: []
platforms: []
developers: []
first_released: ""
date_basis: ""
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "developer", "samples", "original software"]
---

# XGL model

A 3D model as XML. A file with the ending `.zgl` is the same thing in packed form. The name has nothing to do with the display server Xgl for Linux.

## How to recognise it

XML with a root element `WORLD`. The packed form starts with two bytes in front of deflate data. Assimp skips them without a test.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Assimp | reads both forms |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Assimp: the reader](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/XGL/XGLLoader.cpp)

The specification was once on a site of its own, xglspec.org. In 2007 that address already had only advertising. No second description was found, so everything below comes from Assimp's code.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

| Element | Contents |
|---|---|
| `WORLD` | the scene: `LIGHTING`, then objects and meshes |
| `LIGHTING` | `DIRECTIONALLIGHT` (with `DIRECTION`, `DIFFUSE` and `SPECULAR`), `AMBIENT`, `SPHEREMAP` |
| `OBJECT` | a part: `TRANSFORM`, `MESH` or `MESHREF`, and further objects |
| `TRANSFORM` | `FORWARD`, `UP`, `POSITION` and `SCALE` |
| `MESH` | materials, points, normals, texture coordinates and faces |
| `MAT` | a material: `AMB`, `DIFF`, `SPEC`, `EMISS`, `ALPHA`, `SHINE` |

Three numbers of a point or a colour are separated by commas. Colours run from 0 to 1.

**In a mesh** `P` is a point, `N` a normal and `TC` texture coordinates, each with an attribute `ID`. `F` is a triangle with the corners `FV1`, `FV2` and `FV3`. `L` is a line with `LV1` and `LV2`. A corner has `PREF`, `NREF` and `TCREF` with the `ID` of its point, normal and texture coordinates, or a `P`, `N` or `TC` of its own. Each face has a `MAT` or a `MATREF` with the `ID` of a material.

**Transform.** The third axis is the direction that is at right angles to `FORWARD` and `UP`. The matrix has `UP` as its y axis and `FORWARD` as its z axis, all times `SCALE`.

## Open questions and notes

Assimp ignores the ambient light, the sphere map and `OBJECTREF`. It says that it isn't sure what the two bytes at the start of a packed file are.

Who made the format wasn't found in a source that could be opened.

## Sources

- [Assimp: the reader](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/XGL/XGLLoader.cpp)
