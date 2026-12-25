---
id: ply-polygon-file-format
name: "PLY Polygon File Format"
also_known_as: ["Stanford Triangle Format", "Stanford polygon file"]
kinds: ["3D model or scene"]
extensions: ["ply"]
mime_types: []
platforms: []
developers: ["Stanford University", "Greg Turk"]
first_released: "1994"
date_basis: "sourced: the year given by Wikipedia"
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

# PLY Polygon File Format

A simple format for a mesh or a cloud of points, made at Stanford University for scanned objects. The header describes which numbers each point and each face has, so programs can add their own. The best known models in it are Stanford's own scans.

## How to recognise it

The first line is `ply`, the second starts with `format`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Assimp | reads text and binary files |
| Blender | version 2.49 read and wrote them |
| Irrlicht | reads text and binary files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Greg Turk: the PLY polygon file format](https://paulbourke.net/dataformats/ply/)
- [Assimp: the parser](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/Ply/PlyParser.cpp)
- [Blender 2.49: the reader](https://github.com/blender/blender/blob/00f3356d5f4c1705829a959961e4812d7c9a7821/release/scripts/ply_import.py)
- [Irrlicht: another reader](https://github.com/zaki/irrlicht/blob/97472da9c22ae4a49dfcefb9da5156601fa6a82a/source/Irrlicht/CPLYMeshFileLoader.cpp)
- [Wikipedia: PLY](https://en.wikipedia.org/wiki/PLY_(file_format))

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [PlayCanvas compressed PLY](../p/playcanvas-compressed-ply.md): a use of this format for packed Gaussian splats

## Technical specification

**Header.** Lines of text:

| Line | Meaning |
|---|---|
| `ply` | always first |
| `format ascii 1.0` | the data are text; or `binary_little_endian`, `binary_big_endian` |
| `comment …` | a remark; some programs also write `obj_info` |
| `element vertex 8` | a kind of thing, and how many of them follow |
| `property float x` | a value that each of them has |
| `property list uchar int vertex_indices` | a list: type of its length, type of its entries, name |
| `end_header` | the data start after this line |

The types are `char` and `uchar` (1 byte), `short` and `ushort` (2), `int`, `uint` and `float` (4), and `double` (8). Many files use other names for the same types: `int8`, `uint8`, `int16`, `uint16`, `int32`, `uint32`, `float32` and `float64`.

**Data.** All elements follow in the order of the header, and the values of each in the order of its properties. In a text file each element has its own line. In a binary file there is no padding.

**Usual names**

| Element | Properties |
|---|---|
| `vertex` | `x` `y` `z`, normals `nx` `ny` `nz`, colours `red` `green` `blue`, texture `s` `t` or `u` `v` |
| `face` | `vertex_index` or `vertex_indices`: the numbers of the corners, counted from 0 |
| `edge` | `vertex1` `vertex2` and a colour |

A face with more than three corners is split like a fan, from its first corner. Strips of triangles are also used, in an element `tristrips`. A reader should pass over what it doesn't know.

Files with "Gaussian splats" also use PLY. Their points have extra properties such as `f_dc_0`, `scale_0`, `rot_0` and `opacity`.

## Open questions and notes

- The description uses the name `vertex_index`, but its own remark speaks of `vertex_indices`. Both are found in files. Blender 2.49 only accepts the longer one.
- Blender's old reader also knows a type `string`. It isn't in the description.
- The name of a texture file isn't part of the format. Assimp takes it from a line `comment TextureFile`.

## Sources

- Date: <https://en.wikipedia.org/wiki/PLY_(file_format)>
- [Greg Turk: the PLY polygon file format](https://paulbourke.net/dataformats/ply/)
- [Assimp: the parser](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/Ply/PlyParser.cpp)
- [Blender 2.49: the reader](https://github.com/blender/blender/blob/00f3356d5f4c1705829a959961e4812d7c9a7821/release/scripts/ply_import.py)
- [Irrlicht: another reader](https://github.com/zaki/irrlicht/blob/97472da9c22ae4a49dfcefb9da5156601fa6a82a/source/Irrlicht/CPLYMeshFileLoader.cpp)
- [Wikipedia: PLY](https://en.wikipedia.org/wiki/PLY_(file_format))
