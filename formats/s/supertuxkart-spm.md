---
id: supertuxkart-spm
name: "SuperTuxKart model (SPM)"
also_known_as: ["SPM", "SPMA", "SPMN"]
kinds: ["3D model or scene"]
extensions: ["spm"]
mime_types: []
platforms: ["Windows", "Linux", "macOS", "Android"]
developers: ["SuperTuxKart team"]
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
needs: ["samples", "original software"]
---

# SuperTuxKart model (SPM)

The model format of the free racing game SuperTuxKart. It holds meshes with their texture names and, for karts and characters, skeletons with their animation.

## How to recognise it

`53 50` ("SP") at the start. In the next byte the upper five bits are the version, which is 1. The lower three bits are the kind.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| SuperTuxKart | the game itself |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [SuperTuxKart: the loader](https://github.com/supertuxkart/stk-code/blob/edc2278e2a02d5de7706a350239f95182783fce0/src/graphics/sp_mesh_loader.cpp)
- [SuperTuxKart: the reader of the skeletons](https://github.com/supertuxkart/stk-code/blob/edc2278e2a02d5de7706a350239f95182783fce0/lib/graphics_engine/include/ge_animation.hpp)

## Samples

None recorded yet.

## Original software

- [SuperTuxKart](https://supertuxkart.net/)

## Related formats

None known.

## Technical specification

Numbers are little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | "SP" |
| 2 | 1 | version in the upper five bits, 1; kind in the lower three |
| 3 | 1 | flags: 1 normals, 2 vertex colours, 4 tangents |
| 4 | 24 | the box around the model: least x, y, z, then greatest x, y, z, as floats |
| 28 | 2 | number of materials |

The kinds are 0 (SPMS, "space partitioned"), 1 (SPMA, animated) and anything else, which is taken as SPMN, a model that doesn't move. The loader refuses kind 0.

Each **material** is two names of textures. A name is a length byte and that many characters; length 0 means no texture.

Then come a 16-bit count of sectors and, for each sector, a 16-bit count of mesh buffers. A **mesh buffer** has:

- number of vertices, 32 bits
- number of indices, 32 bits
- number of the material, 16 bits, counted from 0
- the vertices
- the indices: one byte each if there are no more than 255 vertices, otherwise two

A **vertex** has these fields, one after another:

| Field | Stored as | Present |
|---|---|---|
| position | 3 floats | always |
| normal | 4 bytes, packed as 10, 10, 10 and 2 bits | with flag 1 |
| colour | one byte 128 for white, or another byte followed by red, green and blue | with flag 2 |
| first texture position | 2 half floats | if the material has a first texture |
| second texture position | 2 half floats | if it has a second one too |
| tangent | 4 bytes, packed like the normal | with flag 4, if there is a first texture |
| joints | four 16-bit numbers, -1 for none | animated models |
| weights | 4 half floats | animated models |

**Skeletons** end an animated model: a byte with their number and a 16-bit number of the frame in which the skin was bound. Each skeleton has:

1. the number of joints that move vertices, then the number of all joints, 16 bits each
2. the names of the joints, with a length byte
3. for each joint its resting place: position (3 floats), rotation (a quaternion x, y, z, w) and scale (3 floats)
4. for each joint the number of its parent, 16 bits, -1 for none
5. a 16-bit number of key frames; each key frame is a 16-bit frame number and then place, rotation and scale for each joint, as in step 3

## Open questions and notes

The game turns away files of any other version. If a model has no normals the game computes them.

No independent reader was searched for beyond the game.

## Sources

- [SuperTuxKart: the loader](https://github.com/supertuxkart/stk-code/blob/edc2278e2a02d5de7706a350239f95182783fce0/src/graphics/sp_mesh_loader.cpp)
- [SuperTuxKart: the reader of the skeletons](https://github.com/supertuxkart/stk-code/blob/edc2278e2a02d5de7706a350239f95182783fce0/lib/graphics_engine/include/ge_animation.hpp)
