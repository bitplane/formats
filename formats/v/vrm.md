---
id: vrm
name: "VRM avatar"
also_known_as: ["VRM"]
kinds: ["3D model or scene"]
extensions: ["vrm"]
mime_types: []
platforms: ["independent"]
developers: ["VRM Consortium"]
first_released: ""
date_basis: ""
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["first release"]
---

# VRM avatar

VRM is a format for human-like figures that a person can wear in virtual worlds, videos and games. It is a [binary glTF](../g/gltf.md) file with extra rules and extra data. The additions say which joint is which part of the body, how faces show feelings, how hair and clothes swing, and what other people may do with the figure.

## How to recognise it

The file begins like a `.glb` file, with `glTF` and version 2. The JSON part names the extension `VRM` (version 0) or `VRMC_vrm` (version 1.0) in `extensionsUsed`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| UniVRM | library for Unity that reads and writes VRM, by the makers of the format |
| assimp | reads it as glTF 2.0; the additions are mostly passed over |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [VRM specification 0.0](https://github.com/vrm-c/vrm-specification/blob/94e82dd346fa6cf0337c4421728640e5252dd38e/specification/0.0/README.md)
- [VRMC_vrm 1.0](https://github.com/vrm-c/vrm-specification/blob/94e82dd346fa6cf0337c4421728640e5252dd38e/specification/VRMC_vrm-1.0/README.md)
- [Rules for the T-pose in version 1.0](https://github.com/vrm-c/vrm-specification/blob/94e82dd346fa6cf0337c4421728640e5252dd38e/specification/VRMC_vrm-1.0/tpose.md)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [glTF](../g/gltf.md) is the base. If the ending is changed to `.glb`, other programs show the figure without the additions.
- [Soul Reaver 2 texture file (.vrm)](../s/soul-reaver-2-vrm.md) has the same ending and is something else.
- [MikuMikuDance model, extended (PMX)](../m/mikumikudance-pmx.md) serves a similar purpose.

## Technical specification

The container and the lists of nodes, meshes and textures are those of glTF 2.0. The additions stand in the JSON part under `extensions`.

| Subject | Version 0 | Version 1.0 |
|---|---|---|
| name of the extension | `VRM` | `VRMC_vrm`, with `specVersion` "1.0" |
| joints of the body | `humanoid` | `humanoid` |
| name, author, permissions | `meta` | `meta` |
| faces | `blendShapeMaster` | `expressions` |
| view of the wearer | `firstPerson` | `firstPerson` |
| movement of the eyes | in `firstPerson` | `lookAt` |
| swinging parts | `secondaryAnimation` | extension `VRMC_springBone` |
| cartoon shading | `materialProperties` (MToon) | extension `VRMC_materials_mtoon` |
| joints bound to others | - | extension `VRMC_node_constraint` |

In both versions the figure stands upright with arms stretched out to the sides, and lengths are in metres. In version 0 it looks towards −Z, in version 1.0 towards +Z.

## Open questions and notes

- The specification was read, but no program code that reads VRM.
- When the format was first published was not found in the texts read here.

## Sources

- [VRM specification 0.0](https://github.com/vrm-c/vrm-specification/blob/94e82dd346fa6cf0337c4421728640e5252dd38e/specification/0.0/README.md)
- [VRMC_vrm 1.0](https://github.com/vrm-c/vrm-specification/blob/94e82dd346fa6cf0337c4421728640e5252dd38e/specification/VRMC_vrm-1.0/README.md)
- [Rules for the T-pose in version 1.0](https://github.com/vrm-c/vrm-specification/blob/94e82dd346fa6cf0337c4421728640e5252dd38e/specification/VRMC_vrm-1.0/tpose.md)
