---
id: 3d-studio-max-ase
name: "3D Studio MAX ASCII export (ASE)"
also_known_as: ["ASK", "ASCII Scene Export"]
kinds: ["3D model or scene"]
extensions: ["ase", "ask"]
mime_types: []
platforms: ["Windows"]
developers: ["Kinetix", "Autodesk"]
first_released: "<=2002"
date_basis: "sourced limit: the date in an example file"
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

# 3D Studio MAX ASCII export (ASE)

A scene as text, written by the export function of 3D Studio MAX. It has meshes, materials, lights, cameras and animation. Many game developers read it because it is easy to parse.

## How to recognise it

The first line is `*3DSMAX_ASCIIEXPORT` and a version number, usually 200.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Assimp | reads meshes, materials, lights, cameras and animation |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Paul Bourke: an example file](https://paulbourke.net/dataformats/ase/)
- [Assimp: the parser](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/ASE/ASEParser.cpp)
- [Assimp: the reader](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/ASE/ASELoader.cpp)

No description by the makers was found. The layout below comes from the example and from Assimp's code, which agree.

## Samples

None recorded yet.

## Original software

- [3D Studio MAX, demo disc with Character Studio](https://archive.org/details/3-d-studio-max-with-character-studio-demo-cd-chs), Kinetix, 1996, a Chinese edition, for Windows
- [Inside 3D Studio MAX, volume 1](https://archive.org/details/inside-3-d-studio-max-volume-1-cd), 1996, the disc of a book, with the demo of the program
- [3D Studio MAX 2](https://archive.org/details/3dsmax20_201907), files of 1997, for Windows
- [3ds max 5.1](https://archive.org/details/3dsmax51), files of 2002, for Windows

None of them was opened for this page.

## Related formats

- [3D Studio scene (3DS, PRJ, MLI)](../0-9/3d-studio-3ds.md): the binary format of the older program

## Technical specification

Each line has a word that starts with a star, and values. Curly brackets hold a block. Strings are in quotes. Blocks may be nested.

| Block | Contents |
|---|---|
| `*COMMENT` | the program that wrote the file, and the date |
| `*SCENE` | file name, first and last frame, frames per second, ticks per frame, background and ambient colour |
| `*MATERIAL_LIST` | `*MATERIAL_COUNT`, then `*MATERIAL` with its number and a block |
| `*GEOMOBJECT` | a mesh |
| `*HELPEROBJECT` `*LIGHTOBJECT` `*CAMERAOBJECT` | helper, light, camera |

An object has `*NODE_NAME`, `*NODE_PARENT` with the name of the parent, `*NODE_TM`, `*TM_ANIMATION`, and `*MATERIAL_REF` with the number of a material. `*NODE_TM` has the matrix as `*TM_ROW0` to `*TM_ROW3`. Row 3 is the position.

**`*MESH`**

| Word | Contents |
|---|---|
| `*MESH_NUMVERTEX` `*MESH_NUMFACES` | counts |
| `*MESH_VERTEX_LIST` | lines `*MESH_VERTEX`: number, x, y, z |
| `*MESH_FACE_LIST` | lines `*MESH_FACE`: number, corners `A:` `B:` `C:`, visible edges `AB:` `BC:` `CA:`, smoothing groups, and number of the sub-material |
| `*MESH_TVERTLIST` `*MESH_TFACELIST` | texture coordinates, and three of their numbers for each face |
| `*MESH_CVERTLIST` `*MESH_CFACELIST` | colours, in the same way |
| `*MESH_MAPPINGCHANNEL` | further sets of texture coordinates |
| `*MESH_NORMALS` | normals for each face and each corner |

All numbers count from 0.

**Material:** name, class, ambient, diffuse and specular colour, `*MATERIAL_SHINE`, `*MATERIAL_SHINESTRENGTH`, `*MATERIAL_TRANSPARENCY`, `*MATERIAL_SHADING` and others. A texture is a block such as `*MAP_DIFFUSE`, with `*BITMAP` for the file name, and offset, tiling and angle. A material may have sub-materials.

**Animation:** key lists for position, rotation and scale. A list either has a value for every sampled frame or the keys of a controller (linear, Bezier or TCB). Times are in ticks. The example has 160 ticks per frame.

## Open questions and notes

Assimp also takes files with a version lower than 200, which it ties to the ending `.asc`. These may have weights for bones in a block `*MESH_SOFTSKINVERTS`. Its source also notes that one version of the exporter left out a closing bracket.

The file lists of the discs under "Original software" were searched for the ending `.ase` without a find.

The example is dated 27 August 2002. The format is older than that, but no source for its first year was found.

## Sources

- [Paul Bourke: an example file](https://paulbourke.net/dataformats/ase/)
- [Assimp: the parser](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/ASE/ASEParser.cpp)
- [Assimp: the reader](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/ASE/ASELoader.cpp)
