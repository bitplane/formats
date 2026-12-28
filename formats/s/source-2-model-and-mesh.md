---
id: source-2-model-and-mesh
name: "Source 2 compiled model and mesh (VMDL_C, VMESH_C)"
also_known_as: ["vmdl_c", "vmesh_c"]
kinds: ["3D model or scene"]
extensions: ["vmdl_c", "vmesh_c"]
mime_types: []
platforms: ["Windows", "Linux", "macOS"]
developers: ["Valve"]
first_released: "<=2013"
date_basis: "sourced limit: the year of Dota 2, which was the first game to use Source 2 when it was moved to that engine in 2015"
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

# Source 2 compiled model and mesh (VMDL_C, VMESH_C)

Models of games made with Valve's engine Source 2. A `vmdl_c` file is the whole model: it names meshes, groups of materials, physics data and movements. The mesh itself is a `vmesh_c` file, or it is inside the model file. Textures have the page [Source 2 texture](../s/source-2-vtex.md); the models of the older Source engine are a different format.

The letter `_c` means "compiled": the files are made from sources that are not part of the games.

## How to recognise it

There is no mark at the start. The first number is the length of the file, the second one (2 bytes at offset 4) is 12. The names of the blocks, such as `DATA`, `VBIB` or `MBUF`, stand in a table near the start.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Source 2 Viewer (ValveResourceFormat) | shows the models and exports them to [glTF](../g/gltf.md) |
| Game Extractor | shows the meshes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ValveResourceFormat, common part of the files: [Resource.cs](https://github.com/ValveResourceFormat/ValveResourceFormat/blob/549c8410691e3cc44a6cd6258bbba7170b1e25bf/ValveResourceFormat/Resource/Resource.cs)
- Buffers: [VBIB.cs](https://github.com/ValveResourceFormat/ValveResourceFormat/blob/549c8410691e3cc44a6cd6258bbba7170b1e25bf/ValveResourceFormat/Resource/Blocks/VBIB.cs)
- Contents of the main block: [Mesh.cs](https://github.com/ValveResourceFormat/ValveResourceFormat/blob/549c8410691e3cc44a6cd6258bbba7170b1e25bf/ValveResourceFormat/Resource/ResourceTypes/Mesh.cs), [Model.cs](https://github.com/ValveResourceFormat/ValveResourceFormat/blob/549c8410691e3cc44a6cd6258bbba7170b1e25bf/ValveResourceFormat/Resource/ResourceTypes/Model.cs)
- Game Extractor: [Viewer_VPK_2_VMDLC.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_VPK_2_VMDLC.java), [Viewer_VPK_VPK_VMESHC.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_VPK_VPK_VMESHC.java)

## Samples

None recorded yet.

## Original software

- [Dota 2](https://store.steampowered.com/app/570), Windows, Linux and macOS, free at Steam
- [Dota 2, copy of the test version of March 2023](https://archive.org/details/dota-2-beta-march-2023-backup)

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

**Header** (16 bytes)

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | length of the file |
| 4 | 2 | version of the header, 12 |
| 6 | 2 | version of this kind of resource |
| 8 | 4 | position of the table of blocks, counted from this field |
| 12 | 4 | number of blocks |

**Entry of the table** (12 bytes): name (4 letters), position counted from this field (4 bytes), length (4 bytes).

| Block | Contents |
|---|---|
| `DATA` | main data of the model or mesh, as a tree of keys and values |
| `VBIB`, `MBUF` | corner points and indices |
| `CTRL` | newer models: lists the meshes that are stored inside the model, with the numbers of their blocks |
| `MDAT` | main data of a mesh stored inside a model |
| `MVTX`, `MIDX` | corner points and indices in newer files, one buffer per block |

**VBIB and MBUF.** The block begins with the position and number of the vertex buffers, then the position and number of the index buffers (4 bytes each). Every position counts from the field in which it stands.

**Buffer record** (24 bytes)

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | number of elements |
| 4 | 4 | bytes per element in the low 26 bits; the bits above say how the data are packed |
| 8 | 4 | position of the list of attributes |
| 12 | 4 | number of attributes |
| 16 | 4 | position of the data |
| 20 | 4 | length of the stored data |

If the length is smaller than elements times bytes, the data are packed with the free library meshoptimizer. If bit 27 is set, they are packed with Zstandard, too.

**Attribute** (56 bytes)

| Offset | Size | Meaning |
|---|---|---|
| 0 | 32 | name, such as `POSITION`, `NORMAL` or `TEXCOORD` |
| 32 | 4 | index of the name |
| 36 | 4 | kind of number, with the numbers of Microsoft's list DXGI_FORMAT |
| 40 | 4 | offset within a corner point |
| 44 | 4 | slot |
| 48 | 4 | kind of slot |
| 52 | 4 | step rate |

**Main data.** A mesh has a list of scene objects with draw calls. Each names a material, the buffers and the range of indices. It also has the bones with their rest matrices, places for attachments, and boxes for hits. A model refers to meshes, materials, physics data and movements.

## Open questions and notes

- The main block is stored in one of several ways, depending on its age: as Valve's binary KeyValues3 or with a description of its structures inside the file. They are not described here.
- Bit 26 marks data that are not packed with meshoptimizer.

## Sources

- Date: <https://en.wikipedia.org/wiki/Dota_2>
- [Resource.cs](https://github.com/ValveResourceFormat/ValveResourceFormat/blob/549c8410691e3cc44a6cd6258bbba7170b1e25bf/ValveResourceFormat/Resource/Resource.cs)
- [VBIB.cs](https://github.com/ValveResourceFormat/ValveResourceFormat/blob/549c8410691e3cc44a6cd6258bbba7170b1e25bf/ValveResourceFormat/Resource/Blocks/VBIB.cs)
- [Mesh.cs](https://github.com/ValveResourceFormat/ValveResourceFormat/blob/549c8410691e3cc44a6cd6258bbba7170b1e25bf/ValveResourceFormat/Resource/ResourceTypes/Mesh.cs)
- [Model.cs](https://github.com/ValveResourceFormat/ValveResourceFormat/blob/549c8410691e3cc44a6cd6258bbba7170b1e25bf/ValveResourceFormat/Resource/ResourceTypes/Model.cs)
- [Viewer_VPK_2_VMDLC.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_VPK_2_VMDLC.java)
- [Viewer_VPK_VPK_VMESHC.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_VPK_VPK_VMESHC.java)
