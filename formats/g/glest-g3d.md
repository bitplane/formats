---
id: glest-g3d
name: "Glest model (G3D)"
also_known_as: ["G3D"]
kinds: ["3D model or scene"]
extensions: ["g3d"]
mime_types: []
platforms: ["Windows", "Linux", "macOS"]
developers: ["Glest Team"]
first_released: "<=2004"
date_basis: "sourced limit: the game Glest came out around 2004"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software"]
---

# Glest model (G3D)

The models of the strategy game Glest and its successor MegaGlest. A model holds one full copy of its points for each frame of the animation.

## How to recognise it

`47 33 44` ("G3D") at the start, then a byte with the version: 2, 3 or 4.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| MegaGlest | the game and its model viewer |
| Blender | with the add-on from MegaGlest's source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [MegaGlest: the structures](https://github.com/MegaGlest/megaglest-source/blob/4ab09c64cb24b9ba00743b2d8e5ff7fb9a2d7b8d/source/shared_lib/include/graphics/model_header.h)
- [MegaGlest: the reader](https://github.com/MegaGlest/megaglest-source/blob/4ab09c64cb24b9ba00743b2d8e5ff7fb9a2d7b8d/source/shared_lib/sources/graphics/model.cpp)
- [MegaGlest: the reader of the Blender add-on](https://github.com/MegaGlest/megaglest-source/blob/4ab09c64cb24b9ba00743b2d8e5ff7fb9a2d7b8d/source/tools/glexemel/g3d_support.py)
- [Wikipedia: Glest](https://en.wikipedia.org/wiki/Glest)

## Samples

None recorded yet.

## Original software

- [MegaGlest](https://megaglest.org/)

## Related formats

None known.

## Technical specification

Numbers are little-endian; whole numbers are unsigned and have 32 bits unless given otherwise.

**Version 4.** After the first four bytes: a 16-bit number of meshes and a byte for the type, 0. Each mesh starts with:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 64 | name |
| 64 | 4 | number of frames |
| 68 | 4 | number of vertices |
| 72 | 4 | number of indices |
| 76 | 12 | diffuse colour, 3 floats |
| 88 | 12 | specular colour, 3 floats |
| 100 | 4 | specular power, float |
| 104 | 4 | opacity, float |
| 108 | 4 | properties: 1 player's colour, 2 both sides visible, and others added later by MegaGlest: 4 can't be selected, 8 glows, 16 transparency from the texture |
| 112 | 4 | textures, one bit for each: 1 diffuse, 2 specular, 4 normal, 8 reflection, 16 colour mask |

Then follow:

1. a 64-byte file name for each texture bit that is set, lowest bit first
2. the positions, 3 floats for each vertex, for the first frame, the second and so on
3. the normals in the same way
4. the texture positions, 2 floats for each vertex, only once and only if there is a texture
5. the indices, three for each triangle, counted from 0

**Version 3.** A 32-bit number of meshes. The header of a mesh has the number of frames for positions, normals, texture positions and colours, then the number of points, of indices, the properties (1 no texture, 2 both sides visible, 4 player's colour) and a 64-byte texture name.

**Version 2** has the same six counts as version 3. Then come three bytes instead of the properties (has a texture, kind of primitives, hides back sides) and the 64-byte name.

In both older versions the data is: positions, normals, texture positions if there is a texture, diffuse colour with opacity (4 floats), 16 bytes for each further frame of colours, and the indices.

Corners run clockwise when seen from the front.

## Open questions and notes

The names of the properties differ a little between the game and the add-on for Blender. Both come from the same project, so they aren't independent.

## Sources

- [MegaGlest: the structures](https://github.com/MegaGlest/megaglest-source/blob/4ab09c64cb24b9ba00743b2d8e5ff7fb9a2d7b8d/source/shared_lib/include/graphics/model_header.h)
- [MegaGlest: the reader](https://github.com/MegaGlest/megaglest-source/blob/4ab09c64cb24b9ba00743b2d8e5ff7fb9a2d7b8d/source/shared_lib/sources/graphics/model.cpp)
- [MegaGlest: the reader of the Blender add-on](https://github.com/MegaGlest/megaglest-source/blob/4ab09c64cb24b9ba00743b2d8e5ff7fb9a2d7b8d/source/tools/glexemel/g3d_support.py)
- [Wikipedia: Glest](https://en.wikipedia.org/wiki/Glest)
