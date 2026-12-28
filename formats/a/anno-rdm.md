---
id: anno-rdm
name: "Anno model and animation (RDM)"
also_known_as: ["RDM"]
kinds: ["3D model or scene", "animation"]
extensions: ["rdm"]
mime_types: []
platforms: ["Windows"]
developers: ["Related Designs", "Ubisoft Blue Byte"]
first_released: "<=2011"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Anno model and animation (RDM)

The models of the city-building games Anno 2070, Anno 2205 and Anno 1800. A file holds one mesh, cut into parts with a material each, and sometimes a skeleton. Animations are files of their own with the same ending.

## How to recognise it

- The first bytes are `52 44 4D 01`, the text "RDM" and the number 1.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [rdm4](https://github.com/lukts30/rdm4) | converts to and from glTF, with skeletons and animations; Rust |
| [Anno-RDM-Converter](https://github.com/VonZeeple/Anno-RDM-Converter) | converts to and from OBJ; Python |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [rdm.py](https://github.com/VonZeeple/Anno-RDM-Converter/blob/18de797c5fcf613a99efff24fc4067bcd86040fd/anno_rdm_converter/rdm.py) in Anno-RDM-Converter: the tree of records.
- [lib.rs](https://github.com/lukts30/rdm4/blob/d7dea57e8199ce40ae8ddb7c1a3afbcd4ab155c3/rdm4lib/src/lib.rs), [vertex.rs](https://github.com/lukts30/rdm4/blob/d7dea57e8199ce40ae8ddb7c1a3afbcd4ab155c3/rdm4lib/src/vertex.rs) and [rdm_anim.rs](https://github.com/lukts30/rdm4/blob/d7dea57e8199ce40ae8ddb7c1a3afbcd4ab155c3/rdm4lib/src/rdm_anim.rs) in rdm4: meshes, skeletons and animations.
- No description by the maker was found.

## Samples

None recorded yet.

## Original software

- [Anno 2070, demo](https://archive.org/details/anno-2070-demo-uk_202404), Related Designs, December 2011, for Windows

It was not opened for this page.

## Related formats

None known.

## Technical specification

Little-endian; numbers have 32 bits unless noted.

### Lists

After the first four bytes come four numbers whose meaning is not known. Everything else is made of lists. Eight bytes stand before each list: the number of entries and the size of one entry. An offset always points to the first entry, so the count is 8 bytes before that place. Offsets count from the start of the file; 0 means that the list is missing. A text is a list of bytes: its length, the size 1, then the characters.

### Main record

It is at 28, with the list's count at 20, and has 12 fields.

| Offset | Contents |
|---|---|
| 28 | two texts, where the model came from |
| 32 | the mesh |
| 36 | the materials |
| 40 | the skeleton |
| 44 | the animation |
| 48 | not known, mostly 0 |

### Mesh

The record of the mesh usually has 23 fields:

| Size | Meaning |
|---|---|
| 4 | offset of texts |
| 4 | offset of the vertex description |
| 4 | not known |
| 4 | offset of the vertices |
| 4 | offset of the indices |
| 4 | offset of the parts |
| … | not known |

- **Vertex description:** the offset leads to another offset, which leads to a list with 16 bytes per component: what it is, the kind of number, the way to read it, and how many. What it is: 0 position, 1 normal, 2 tangent, 3 bitangent, 4 texture coordinate, 5 colour, 6 bone weights, 7 bone numbers.
- **Vertices:** positions and texture coordinates are mostly 16-bit floating-point numbers. Normals and tangents are four bytes, where 0 to 255 stand for -1 to 1.
- **Indices:** 16 bits (Anno-RDM-Converter also accepts 32), three per triangle, counted from 0.
- **Parts:** 28 bytes each: first index, number of indices, number of the material, and 16 bytes that are zero.

rdm4 names the arrangements after their parts, for example `P4h_N4b_G4b_B4b_T2h`: position of four half floats, normal, tangent and bitangent of four bytes, texture coordinate of two half floats; 24 bytes.

### Materials

A list of records of 28 bytes. The first field is the offset of the material: offset of its name, offset of the texture's file name, a flag, and nine more fields.

### Skeleton

The offset leads to another offset and that to a list with 84 bytes per bone: offset of the name, position x, y, z, quaternion x, y, z, w (floats), the number of the parent (one byte), and 51 bytes that rdm4 skips. The values lead from the model to the bone: rdm4 rotates the position by the quaternion and turns its sign to find the place of the bone.

### Animation

The record holds the offset of the model's name, a number not known, and the length of the animation. After the name comes a list with 24 bytes for each bone; the first field is the offset of the bone's name. After each bone's name stands the list of its keys, 32 bytes each: quaternion x, y, z, w, position x, y, z, and the time, all floats.

## Open questions and notes

- rdm4 has text files for AI helpers in its newer states. The version used here (0.8.0) is from before that.
- Neither reader says whether the triangles run clockwise.

## Sources

- Date: <https://en.wikipedia.org/wiki/Anno_2070>
- [Anno 1800](https://en.wikipedia.org/wiki/Anno_1800) at Wikipedia
- [rdm.py](https://github.com/VonZeeple/Anno-RDM-Converter/blob/18de797c5fcf613a99efff24fc4067bcd86040fd/anno_rdm_converter/rdm.py)
- [lib.rs](https://github.com/lukts30/rdm4/blob/d7dea57e8199ce40ae8ddb7c1a3afbcd4ab155c3/rdm4lib/src/lib.rs)
- [vertex.rs](https://github.com/lukts30/rdm4/blob/d7dea57e8199ce40ae8ddb7c1a3afbcd4ab155c3/rdm4lib/src/vertex.rs)
- [rdm_anim.rs](https://github.com/lukts30/rdm4/blob/d7dea57e8199ce40ae8ddb7c1a3afbcd4ab155c3/rdm4lib/src/rdm_anim.rs)
