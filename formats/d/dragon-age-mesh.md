---
id: dragon-age-mesh
name: "Dragon Age mesh (MSH, MMH)"
also_known_as: ["MSH", "MMH"]
kinds: ["3D model or scene"]
extensions: ["msh", "mmh"]
mime_types: []
platforms: ["Windows", "PlayStation 3", "Xbox 360"]
developers: ["BioWare"]
first_released: "<=2011"
date_basis: "sourced limit: the year of Dragon Age II; the first game of the series is older and uses the format, too"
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

# Dragon Age mesh (MSH, MMH)

Models of the role-playing games Dragon Age: Origins and Dragon Age II. An MMH file holds the tree of nodes and names the mesh file; the MSH file holds the corner points and indices. Both are files in BioWare's general GFF format, version 4, in which a file also describes its own structures.

It has nothing in common with the MSH files of [MSH mesh (Dragon Nest)](../d/dragon-nest-msh.md) or [Zero Engine model (MSH)](../z/zero-engine-msh.md).

## How to recognise it

The file begins with `GFF V4.0` (or `V4.1`), followed by four letters for the platform and `MESH` or `MMH `.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| xoreos | free rewrite of BioWare's engines; reads both files |
| Game Extractor | shows the mesh in an MSH file |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- GFF version 4 in xoreos: [gff4file.cpp](https://github.com/xoreos/xoreos/blob/6774724d5c05e09ce0d01e00b8b62f956ddcb74b/src/aurora/gff4file.cpp)
- Names of the numbered fields: [gff4fields.h](https://github.com/xoreos/xoreos/blob/6774724d5c05e09ce0d01e00b8b62f956ddcb74b/src/aurora/gff4fields.h)
- Reader of the models: [model_dragonage.cpp](https://github.com/xoreos/xoreos/blob/6774724d5c05e09ce0d01e00b8b62f956ddcb74b/src/graphics/aurora/model_dragonage.cpp)
- Game Extractor: [Viewer_ERF_ERFV30_MSH_GFFV40.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ERF_ERFV30_MSH_GFFV40.java)

## Samples

None recorded yet.

## Original software

- [Dragon Age: Origins, Ultimate Edition at Steam](https://store.steampowered.com/app/47810/Dragon_Age_Origins_Ultimate_Edition/), for Windows, for sale
- [Dragon Age II, Ultimate Edition at Steam](https://store.steampowered.com/app/1238040/Dragon_Age_II_Ultimate_Edition/), for Windows, for sale

## Related formats

None known.

## Technical specification

**Header.** `GFF `, `V4.0`, platform, kind of file, version of that kind (4 letters each), number of structures (4 bytes). `V4.1` adds the number and position of shared texts. The position of the data ends the header. In files for the PC the low byte comes first, in files for the PlayStation 3 and the Xbox 360 the high byte.

**Structures.** For each: a name of 4 letters, the number of its fields, the position of their descriptions, and its size in bytes (4 bytes each).

**Fields** (12 bytes each)

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | number of the field, which says what it means |
| 4 | 2 | type; for a structure its index in the list above |
| 6 | 2 | flags, among them "is a list", "is a structure" and "is a reference" |
| 8 | 4 | offset of the value within its structure |

The first structure of the list is the root and lies at the start of the data. A list is stored as a position, counted from the start of the data; there stands the number of entries, then the entries.

**Mesh.** The root has a list of parts (field 8021), one block with all corner points (8022) and one with all indices (8023). Each part has, among others:

| Field | Meaning |
|---|---|
| 8000 | bytes per corner point |
| 8001 | number of corner points |
| 8002 | number of indices |
| 8003 | kind of primitive; xoreos only reads 0, triangles |
| 8004 | kind of index; 0 means 2 bytes |
| 8006 | position of the part in the block of corner points, in bytes |
| 8009 | first index |
| 8025 | list that describes a corner point: stream, offset, kind of number, use, index of the use (fields 8026 to 8030) |

**Tree.** The nodes of an MMH file have names, positions (`trsl`) and rotations (`rota`). A node of the kind `mshh` refers to a part of the mesh file by name and names its material.

## Open questions and notes

- Game Extractor finds the two blocks in a shorter way, by fixed positions. It was made for Dragon Age II.
- xoreos refuses files in which the base index, the lowest index or the stream is not 0, so what these fields do is not confirmed.

## Sources

- Date: <https://en.wikipedia.org/wiki/Dragon_Age_II>
- [gff4file.cpp](https://github.com/xoreos/xoreos/blob/6774724d5c05e09ce0d01e00b8b62f956ddcb74b/src/aurora/gff4file.cpp)
- [gff4fields.h](https://github.com/xoreos/xoreos/blob/6774724d5c05e09ce0d01e00b8b62f956ddcb74b/src/aurora/gff4fields.h)
- [model_dragonage.cpp](https://github.com/xoreos/xoreos/blob/6774724d5c05e09ce0d01e00b8b62f956ddcb74b/src/graphics/aurora/model_dragonage.cpp)
- [Viewer_ERF_ERFV30_MSH_GFFV40.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ERF_ERFV30_MSH_GFFV40.java)
