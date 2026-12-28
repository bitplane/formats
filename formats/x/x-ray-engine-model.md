---
id: x-ray-engine-model
name: "X-Ray Engine models"
also_known_as: ["OGF", "X-Ray Engine object", "S.T.A.L.K.E.R. model"]
kinds: ["3D model or scene", "animation"]
extensions: ["ogf", "object", "omf", "skl", "skls", "bones", "dm", "details", "anm"]
mime_types: []
platforms: ["Windows"]
developers: ["GSC Game World"]
first_released: "<=2007"
date_basis: "sourced limit: the year the first game came out"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "MIME type"]
---

# X-Ray Engine models

Models and movements in the S.T.A.L.K.E.R. games. Artists work with `.object` files. The tools of the game turn them into `.ogf` files, which the game loads.

## How to recognise it

There is no text mark. Both main kinds are lists of blocks, each with a 4-byte number and a 4-byte length.

- `.ogf`: the first block has the number 1. In TrID's samples the file begins `01 00 00 00 2C 00 00 00 04`: a header of 44 bytes for version 4.
- `.object`: the outer block has the number hex `7777`.

## Versions and variants

| Ending | What it holds |
|---|---|
| `.object` | a model as the artist made it |
| `.ogf` | the model for the game; versions 2, 3 and 4 are known |
| `.omf` | movements for the game |
| `.skl`, `.skls` | one or several movements of a skeleton, for the artist |
| `.bones` | settings of the bones |
| `.anm` | a path through space |
| `.dm`, `.details` | grass and other small things |

The games keep these files in archives, whose endings are `.db0`, `.xdb0` and the like.

## What opens it

| Program | What it does |
|---|---|
| [blender-xray](https://github.com/PavelBlend/blender-xray/blob/40692e0caaa1e3144beadd342a94e74ff305f0b3/README.md) | add-on for Blender; its table says which kinds it reads and which it writes |
| [OpenXRay](https://github.com/OpenXRay/xray-16/tree/2a8e51405682f9aae63c184a8174b6862ef8ef5d) | open version of the game engine; loads `.ogf` and `.omf` |

## Documentation

- [blender-xray, README](https://github.com/PavelBlend/blender-xray/blob/40692e0caaa1e3144beadd342a94e74ff305f0b3/README.md): table of all kinds, and [its wiki](https://github.com/PavelBlend/blender-xray/wiki)
- blender-xray, constants for [`.ogf`](https://github.com/PavelBlend/blender-xray/blob/40692e0caaa1e3144beadd342a94e74ff305f0b3/io_scene_xray/formats/ogf/fmt.py) and [`.object`](https://github.com/PavelBlend/blender-xray/blob/40692e0caaa1e3144beadd342a94e74ff305f0b3/io_scene_xray/formats/obj/fmt.py)
- blender-xray, [reader for the blocks](https://github.com/PavelBlend/blender-xray/blob/40692e0caaa1e3144beadd342a94e74ff305f0b3/io_scene_xray/rw/read.py) and [for the `.ogf` header](https://github.com/PavelBlend/blender-xray/blob/40692e0caaa1e3144beadd342a94e74ff305f0b3/io_scene_xray/formats/ogf/imp/header.py)
- [TrID: OGF](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/o/ogf-x-ray.trid.xml)

## Samples

None recorded yet.

## Original software

- [S.T.A.L.K.E.R. development assets](https://archive.org/details/stalker-trilogy-development-assets): the makers' tools (X-Ray SDK) and source files, 15 GB
- [S.T.A.L.K.E.R.: Shadow of Chernobyl](https://archive.org/details/s.-t.-a.-l.-k.-e.-r.-shadow-of-chernobyl) (Windows, 2007): the game. Whether this copy is unchanged isn't known.

## Related formats

None known.

## Technical specification

From blender-xray. Numbers are little-endian.

**Blocks.** A 4-byte number, a 4-byte length, then the data. If the top bit of the number is set, the data are packed: the first 4 bytes are the full length, and the rest is packed with LZ and Huffman codes.

**`.ogf`, header (block 1)**

| Size | Contents |
|---|---|
| 1 | version |
| 1 | kind of model |
| 2 | number of the shader |
| 24 | in version 4: the box around the model, six floating-point numbers |
| 16 | in version 4: the sphere around it, centre and radius |

Version 3 keeps the box in block 6 and the sphere in block 11.

**`.ogf`, other blocks**

| Contents | Version 4 | Version 3 |
|---|---|---|
| name of the texture | 2 | 2 |
| points | 3 | 7 |
| triangles | 4 | 8 |
| parts of the model | 9 | 17 |
| names of the bones | 13 | 13 |
| movements | 14 | |
| free text | 17 | |
| who made it, and when | 18 | |

Kinds of model in version 4 are 0 plain, 1 with parts, 2 with fewer points far away, 3 moving skeleton, 6 flat picture for far away, 7 and 11 tree, and 10 stiff skeleton.

**`.object`**, all inside the block `7777`

| Block (hex) | Contents |
|---|---|
| `0900` | version, 10 (hex) |
| `0905` to `0907` | materials |
| `0910` | meshes |
| `0912` | free text |
| `0913`, `0921` | bones |
| `0916` | movements |
| `0922` | who made it, and when |

A mesh has its own blocks: `1001` name, `1004` box, `1005` points, `1006` triangles, `1012` texture maps, `1013` smoothing groups and `1014` normals.

## Open questions and notes

None recorded yet.

## Sources

- [blender-xray, README](https://github.com/PavelBlend/blender-xray/blob/40692e0caaa1e3144beadd342a94e74ff305f0b3/README.md)
- [its wiki](https://github.com/PavelBlend/blender-xray/wiki)
- [`.ogf`](https://github.com/PavelBlend/blender-xray/blob/40692e0caaa1e3144beadd342a94e74ff305f0b3/io_scene_xray/formats/ogf/fmt.py)
- [`.object`](https://github.com/PavelBlend/blender-xray/blob/40692e0caaa1e3144beadd342a94e74ff305f0b3/io_scene_xray/formats/obj/fmt.py)
- [reader for the blocks](https://github.com/PavelBlend/blender-xray/blob/40692e0caaa1e3144beadd342a94e74ff305f0b3/io_scene_xray/rw/read.py)
- [for the `.ogf` header](https://github.com/PavelBlend/blender-xray/blob/40692e0caaa1e3144beadd342a94e74ff305f0b3/io_scene_xray/formats/ogf/imp/header.py)
- [TrID: OGF](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/o/ogf-x-ray.trid.xml)
