---
id: quick3d-object-and-scene
name: "Quick3D object and scene"
also_known_as: ["Q3O", "Q3S"]
kinds: ["3D model or scene"]
extensions: ["q3o", "q3s"]
mime_types: []
platforms: ["Windows"]
developers: ["quick3D"]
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
needs: ["samples", "date"]
---

# Quick3D object and scene

Models (`.q3o`) and whole scenes (`.q3s`) of Quick3D, a program that shows and converts 3D models on Windows. A file has points and polygons, materials, and the pictures for the surfaces.

## How to recognise it

An object starts with the eight letters `quick3Do`, a scene with `quick3Ds`. Two characters for the version follow, such as `30`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Assimp | open library |
| quick3D | the program itself; shareware for Windows |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Description of the format](https://paulbourke.net/dataformats/q3o/)
- [Assimp: the reader](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/Q3D/Q3DLoader.cpp)

## Samples

None recorded yet.

## Original software

The maker's site: <http://www.quick3d.com/>.

## Related formats

None known.

## Technical specification

Numbers are little-endian, and texts end with a zero byte.

**Header (22 bytes):**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | `quick3Do` or `quick3Ds` |
| 8 | 2 | version as text, `30` |
| 10 | 4 | number of meshes |
| 14 | 4 | number of materials |
| 18 | 4 | number of textures |

Then come parts. Each starts with one letter and has no length, so a reader must know all of them.

| Letter | Part |
|---|---|
| `m` | mesh |
| `c` | material |
| `t` | texture |
| `s` | scene |

**Mesh:**

1. number of points (32 bits), then the points (3 floats each)
2. number of faces (32 bits); the number of corners of each face (16 bits each); the numbers of the points for all corners, one face after the other (32 bits each); the material of each face (32 bits)
3. number of normals (32 bits), then the normals (3 floats each)
4. only if the header counts any textures: number of texture coordinates (32 bits), the coordinates (2 floats each), and for each corner the number of its coordinates (32 bits)
5. centre of mass (3 floats) and bounding box (6 floats)

**Material:** name, ambient, diffuse and specular colour (3 floats each), transparency (float).

**Texture:** name, width and height (32 bits each), pixels with one byte each for red, green and blue.

**Scene:** position, a 4 × 4 matrix, an axis and an angle in degrees, position and direction of the eye, colours of foreground and background, a coloured filter, colour of the light, a background picture (width, height, name, pixels), fog and gamma.

## Open questions and notes

The two sources disagree in some places:

- Assimp reads one more 32-bit number after the transparency of a material, and uses it as the number of its texture. The description doesn't have it.
- Assimp always reads the count of texture coordinates. In the description the count is missing if there are no textures.
- For versions after 3.0 Assimp skips one more byte per face at the end of a mesh.
- Assimp notes four unknown bytes in the scene part.

## Sources

- [Description of the format](https://paulbourke.net/dataformats/q3o/)
- [Assimp: the reader](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/Q3D/Q3DLoader.cpp)
