---
id: nintendo-j3d-bmd-bdl
name: "Nintendo J3D model (BMD, BDL)"
also_known_as: ["BMD3", "BDL4", "J3D", "J3D2"]
kinds: ["3D model or scene"]
extensions: ["bmd", "bdl"]
mime_types: []
platforms: ["GameCube", "Wii"]
developers: ["Nintendo"]
first_released: "<=2001"
date_basis: "sourced limit: the year the GameCube came out; not known which game used the format first"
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

# Nintendo J3D model (BMD, BDL)

Models made with J3D, a part of Nintendo's JSystem library for the GameCube, which later served on the Wii too. A file holds points, bones, materials and textures of one model. `.bdl` is `.bmd` with one more block, in which the materials are already written as commands for the graphics chip.

## How to recognise it

The first eight letters are `J3D2bmd2`, `J3D2bmd3` or `J3D2bdl4`. The length of the file follows with the high byte first, and the first block, `INF1`, starts at offset 32.

## Versions and variants

| Mark | Meaning |
|---|---|
| `J3D2bmd2` | older model; its materials are in a block `MAT2` |
| `J3D2bmd3` | usual model, materials in `MAT3` |
| `J3D2bdl4` | as `bmd3`, with the block `MDL3` added |
| `J3D2bmt3` | only materials and textures, ending `.bmt` |

The movements are separate files with the same head and marks such as `J3D1bck1` (key frames of bones), `J3D1bca1` (bones, every frame), `J3D1btk1` (texture coordinates), `J3D1brk1` (colours of the material stages), `J3D1bpk1` (material colours), `J3D1btp1` (exchange of textures) and `J3D1bva1` (visibility).

## What opens it

| Program | What it does |
|---|---|
| noclip.website | shows levels and models of many games in the browser; reads all three marks |
| gclib | Python library that reads and writes the files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Reader in TypeScript with many remarks: [`J3DLoader.ts`](https://github.com/magcius/noclip.website/blob/6825ebad9f1b44fa4f404f15cc15307269b1c863/src/Common/JSYSTEM/J3D/J3DLoader.ts) of noclip.website
- Independent Python library: [`j3d.py`](https://github.com/LagoLunatic/gclib/blob/dff7278b54d4b7c94ddb4dfbe3251203f098b3cb/gclib/j3d.py), with one file for each block, such as [`inf1.py`](https://github.com/LagoLunatic/gclib/blob/dff7278b54d4b7c94ddb4dfbe3251203f098b3cb/gclib/j3d_chunks/inf1.py), [`jnt1.py`](https://github.com/LagoLunatic/gclib/blob/dff7278b54d4b7c94ddb4dfbe3251203f098b3cb/gclib/j3d_chunks/jnt1.py), [`shp1.py`](https://github.com/LagoLunatic/gclib/blob/dff7278b54d4b7c94ddb4dfbe3251203f098b3cb/gclib/j3d_chunks/shp1.py) and [`mdl3.py`](https://github.com/LagoLunatic/gclib/blob/dff7278b54d4b7c94ddb4dfbe3251203f098b3cb/gclib/j3d_chunks/mdl3.py)

## Samples

None recorded yet.

## Original software

- [Super Mario Sunshine](https://archive.org/details/super-mario-sunshine-usa) (Nintendo, 2002, GameCube), American
- [The Legend of Zelda: The Wind Waker](https://archive.org/details/legend-of-zelda-the-the-wind-waker-usa.-7z) (Nintendo, 2003, GameCube), American

None of them was opened for this page.

## Related formats

- [Nintendo BTI (GameCube / Wii)](../n/nintendo-bti.md) – the texture format that also fills the block `TEX1`
- [Nintendo Wii BRRES and TEX0](../n/nintendo-wii-brres.md) – the later format of many Wii games

## Technical specification

Numbers have the high byte first. Head:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | mark |
| 8 | 4 | length of the file |
| 12 | 4 | number of blocks |
| 16 | 16 | not needed by the readers; filled with 0xFF or a short text. In `bck1` files the last 4 bytes may be the offset of sound data |

The blocks follow directly. Each starts with four letters and its length, which includes these 8 bytes. Offsets inside a block count from its start.

| Block | Content |
|---|---|
| `INF1` | scene: which bone, material and shape belong together |
| `VTX1` | arrays of positions, normals, colours and texture coordinates |
| `EVP1` | bones and weights for points that follow several bones |
| `DRW1` | list that says for each matrix whether it is a bone or an entry of `EVP1` |
| `JNT1` | bones |
| `SHP1` | shapes with the drawing commands |
| `MAT3` | materials |
| `MDL3` | materials as commands for the chip, only in `bdl4` |
| `TEX1` | textures |

**INF1.** At offset 8 stand flags of 2 bytes, whose lowest 4 bits choose the way scale is handed on to children: 0 plain, 1 as in Softimage, 2 as in Maya. At 12 is the number of matrix groups, at 16 the number of points, at 20 the offset of the scene. The scene is a list of pairs of 2-byte numbers, a kind and a value:

| Kind | Meaning |
|---|---|
| 0 | end |
| 1 | what follows belongs to the last entry |
| 2 | back to the level above |
| 0x10 | bone, value is its number in `JNT1` |
| 0x11 | material, value is its number |
| 0x12 | shape, value is its number in `SHP1` |

**VTX1.** At offset 8 is the offset of a list of formats, then come 13 offsets of 4 bytes: positions, normals, normals with tangents, two colour arrays and eight arrays of texture coordinates; 0 means that an array is missing. A format has 16 bytes: which array (4), number of components (4), type of number (4), and a byte that says by how many bits a whole number is to be shifted for the fraction. The list ends with the attribute 0xFF.

**JNT1.** At offset 8 is the number of bones (2 bytes), at 12 the offset of the bones, at 20 that of the names. A bone has 64 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | kind of matrix |
| 2 | 1 | 0 or 255, whether the scale of the parent counts |
| 3 | 1 | filler, 0xFF |
| 4 | 12 | scale, three floating-point numbers |
| 16 | 6 | rotation about x, y, z, where 0x8000 is half a turn |
| 22 | 2 | filler, 0xFFFF |
| 24 | 12 | position |
| 36 | 4 | radius of a sphere around the part |
| 40 | 24 | box around the part, lowest and highest corner |

**SHP1.** A shape has 40 bytes. The drawing commands are the chip's own: a byte for the kind of primitive, a count of 2 bytes and then for each corner the places in the arrays of `VTX1`, as laid down by the shape's list of attributes.

**TEX1.** At offset 8 is the number of textures (2 bytes), at 12 the offset of their heads, at 16 that of the names. Each head has 32 bytes and is the head of a [BTI texture](../n/nintendo-bti.md).

**Names.** A table of names has a count of 2 bytes and 2 bytes of filler, then for each name a checksum and an offset of 2 bytes each. The offsets count from the start of the table.

## Open questions and notes

- One of the two readers has met a file in which the head names more blocks than there are.
- A `MAT3` entry has 332 bytes and an entry of `MAT2` 312; their many parts are pointers into lists of the same block and are not laid out here. Both readers cover them.

## Sources

- [`J3DLoader.ts`](https://github.com/magcius/noclip.website/blob/6825ebad9f1b44fa4f404f15cc15307269b1c863/src/Common/JSYSTEM/J3D/J3DLoader.ts)
- [`j3d.py`](https://github.com/LagoLunatic/gclib/blob/dff7278b54d4b7c94ddb4dfbe3251203f098b3cb/gclib/j3d.py)
- [`inf1.py`](https://github.com/LagoLunatic/gclib/blob/dff7278b54d4b7c94ddb4dfbe3251203f098b3cb/gclib/j3d_chunks/inf1.py)
- [`jnt1.py`](https://github.com/LagoLunatic/gclib/blob/dff7278b54d4b7c94ddb4dfbe3251203f098b3cb/gclib/j3d_chunks/jnt1.py)
- [`shp1.py`](https://github.com/LagoLunatic/gclib/blob/dff7278b54d4b7c94ddb4dfbe3251203f098b3cb/gclib/j3d_chunks/shp1.py)
- [`mdl3.py`](https://github.com/LagoLunatic/gclib/blob/dff7278b54d4b7c94ddb4dfbe3251203f098b3cb/gclib/j3d_chunks/mdl3.py)
