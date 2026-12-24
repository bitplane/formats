---
id: blitz3d-model
name: "Blitz3D model (B3D)"
also_known_as: ["BB3D", "Blitz3D b3d"]
kinds: ["3D model or scene", "animation"]
extensions: ["b3d"]
mime_types: []
platforms: ["Windows"]
developers: ["Mark Sibly"]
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

# Blitz3D model (B3D)

The model format of Blitz3D, a BASIC language for writing 3D games. It holds textures, materials and a tree of nodes with meshes, bones and movement. The description is in the public domain, and other engines took the format over: Luanti (once called Minetest) uses it for its figures.

## How to recognise it

The file starts with the four letters `BB3D`. The model format of the train simulator OpenBVE has the same ending, but is plain text.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Blitz3D | the original program; its source is open now |
| Assimp | open library |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Mark Sibly: description of the format, version 0.01, copy at Luanti](https://docs.luanti.org/for-creators/models/b3d-spec/)
- [Blitz3D's own reader](https://github.com/blitz-research/blitz3d/blob/6beb288cb5962393684a59a4a44ac11524894939/blitz3d/loader_b3d.cpp)
- [Assimp: the reader](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/B3D/B3DImporter.cpp)

## Samples

None recorded yet.

## Original software

The source of Blitz3D: <https://github.com/blitz-research/blitz3d>.

## Related formats

None known.

## Technical specification

Numbers are little-endian. The file is one big chunk that contains others. A chunk has a tag of four letters, a 32-bit length that doesn't count these eight bytes, and its contents. A reader skips chunks it doesn't know. Texts end with a zero byte.

| Chunk | Contents |
|---|---|
| `BB3D` | version (32 bits; major × 100 + minor), then `TEXS`, `BRUS` and `NODE` |
| `TEXS` | list of textures: file name, flags, way of blending, position (2 floats), scale (2 floats), rotation in radians (float) |
| `BRUS` | number of textures per material; then for each material: name, red, green, blue, alpha, shininess (floats), way of blending, effects, and the numbers of its textures (-1 for none) |
| `NODE` | name, position (3 floats), scale (3 floats), rotation (quaternion, w first); then one `MESH` or `BONE`, any number of `KEYS` and further `NODE` chunks, and perhaps `ANIM` |
| `MESH` | number of a material, or -1; then one `VRTS` and one or more `TRIS` |
| `VRTS` | flags, number of sets of texture coordinates (up to 8), numbers per set (up to 4); then the points |
| `TRIS` | number of a material, or -1; then triangles as three 32-bit numbers of points, counted from 0 |
| `BONE` | list of a point's number and a weight (float) |
| `KEYS` | flags; then for each key the frame and the values the flags name |
| `ANIM` | flags (not used), number of frames, frames per second (float) |

**Point:** position (3 floats); normal (3 floats) if flag 1 is set; colour (4 floats: red, green, blue, alpha) if flag 2 is set; then the texture coordinates.

**Key:** frame number (32 bits); position (3 floats) if flag 1 is set; scale (3 floats) if flag 2 is set; rotation (quaternion, w first) if flag 4 is set.

A node without `MESH` and `BONE` is only a point to turn others around. The texture flag 65536 means that the second set of texture coordinates is used.

## Open questions and notes

Blitz3D itself opens only files with version 0 or 1, and uses only the first two sets of texture coordinates. It reads the number of frames in `ANIM` but skips the frames per second.

Assimp turns texture coordinates upside down and changes the sign of w in quaternions, as its own axes are different.

Blitz for Windows appeared from the year 2000 on; the year of this format isn't known.

## Sources

- [Wikipedia: Blitz BASIC](https://en.wikipedia.org/wiki/Blitz3D)
- [Mark Sibly: description of the format, version 0.01, copy at Luanti](https://docs.luanti.org/for-creators/models/b3d-spec/)
- [Blitz3D's own reader](https://github.com/blitz-research/blitz3d/blob/6beb288cb5962393684a59a4a44ac11524894939/blitz3d/loader_b3d.cpp)
- [Assimp: the reader](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/B3D/B3DImporter.cpp)
