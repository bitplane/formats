---
id: 3d-gamestudio-hmp
name: "3D GameStudio terrain (HMP)"
also_known_as: ["Acknex height map", "HMP4", "HMP5", "HMP7"]
kinds: ["3D model or scene"]
extensions: ["hmp"]
mime_types: []
platforms: ["Windows"]
developers: ["Conitec Datasystems"]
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
needs: ["samples"]
---

# 3D GameStudio terrain (HMP)

HMP is the landscape format of 3D GameStudio. It has a grid of heights and one or more pictures of the ground.

## How to recognise it

The first four bytes are `HMP4`, `HMP5` or `HMP7`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Assimp | open library; reads HMP5 and HMP7, and only the first picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Assimp: structures, HMPFileData.h](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/HMP/HMPFileData.h)
- [Assimp: reader, HMPLoader.cpp](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/HMP/HMPLoader.cpp)

## Samples

None recorded yet.

## Original software

- [Download page of the maker](https://3dgamestudio.com/download.php), Gamestudio A8, free version, update 8.47.1, for Windows
- [Gamestudio A8 on disc](https://archive.org/details/3d-gs-a8), a disc image with more tutorials, for Windows
- [A6 3D GameStudio 6.40.5](https://archive.org/details/3d-gamestudio-6.40.5), 2003, for Windows

None of them was opened for this page.

## Related formats

- [3D GameStudio MDL](../0-9/3d-gamestudio-mdl.md): models of the same program
- [Quake MDL](../q/quake-mdl.md): the header comes from there

## Technical specification

All numbers are little-endian.

**Header (84 bytes):**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | letters |
| 4 | 4 | version |
| 8 | 12 | scale (3 floats) |
| 20 | 12 | origin of the scale (3 floats) |
| 32 | 4 | radius of a sphere around the terrain (float) |
| 36 | 4 | size of a cell in x (float) |
| 40 | 4 | size of a cell in y (float) |
| 44 | 4 | number of points in one row (float) |
| 48 | 4 | number of skins |
| 52 | 4 | width of a skin |
| 56 | 4 | height of a skin |
| 60 | 4 | number of points |
| 64 | 4 | number of triangles, 0 |
| 68 | 4 | number of frames |
| 72 | 4 | number of texture coordinates, 0 |
| 76 | 4 | flags |
| 80 | 4 | average size (float) |

Then come the skins, in the same form as in the program's models. After them, Assimp skips 36 bytes without knowing what they are. It supposes that this is the header of a frame.

**Points** follow row by row. The number of rows is the number of points divided by the points in a row.

| Variant | One point |
|---|---|
| `HMP5` | height (16 bits, unsigned), number of a normal in Quake's table (1 byte), 1 byte of filling |
| `HMP7` | height (16 bits, unsigned), x and y of the normal (signed bytes) |

Assimp computes the height as (value / 65535 − 0.5) × the size of a cell in x × 8.

## Open questions and notes

- The formula for the height is a guess of Assimp's authors. A remark in the code asks whether the fields for the scale should be used instead.
- Assimp knows the letters `HMP4` but doesn't read that variant.
- The file lists of the discs of [A5](https://archive.org/details/gamestudio) and [A8](https://archive.org/details/3d-gs-a8) have no file with the ending `.hmp`.
- We did not find an official description or a second reader.

## Sources

- [Assimp: structures, HMPFileData.h](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/HMP/HMPFileData.h)
- [Assimp: reader, HMPLoader.cpp](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/HMP/HMPLoader.cpp)
