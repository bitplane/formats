---
id: granny-grn
name: "Granny 3D model, version 1 (GRN)"
also_known_as: ["Granny 1 file", "Granny V1"]
kinds: ["3D model or scene", "animation"]
extensions: ["grn"]
mime_types: []
platforms: ["Windows"]
developers: ["RAD Game Tools"]
first_released: "<=2001"
date_basis: "sourced limit: Ultima Online: Third Dawn, whose models are in this format, came out in March 2001, [Wikipedia](https://en.wikipedia.org/wiki/Ultima_Online)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# Granny 3D model, version 1 (GRN)

Meshes, skeletons and animations of games that used the first version of the Granny toolkit. The best-known files belong to the three-dimensional client of Ultima Online: Third Dawn and its later expansions. Sacred, Age of Mythology and Duke Nukem: Manhattan Project have `.grn` files too. The later format [GR2](../g/granny-gr2.md) of the same toolkit is built in another way.

## How to recognise it

The 32-bit number CA5E0000 (hexadecimal) stands at offset 64. The bytes on disk are 00 00 5E CA. The first 64 bytes are the same kind of block in all files according to the readers, but neither reader checks them. All other block types have CA5E as their upper half as well.

## Versions and variants

The two open readers know files of Ultima Online. Files of its expansion Mondain's Legacy have one more section, CA5E0100, whose meaning isn't known. The author of one reader calls the files of Sacred a little newer but still version 1. Nobody has recorded a version number inside the file.

## What opens it

| Program | What it does |
|---|---|
| Iris | free client for Ultima Online; its Granny loader shows meshes and animations |
| Iris2 | the later client; second loader, written anew |

Three converters or parsers written with the help of AI tools exist as well: `granny1-parser`, `open-grn-converter` and `grn2glb`. They weren't used for this page. Users of a forum also describe a changed copy of the maker's Granny Viewer that turns a GRN file into GR2.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Block structures and reader in Iris2: [grannyparser.h](https://github.com/kblaschke/Iris2/blob/c3f53748f3366d6716e89c9aa94a6743a72edc6e/include/grannyparser.h), [grannyparser.cpp](https://github.com/kblaschke/Iris2/blob/c3f53748f3366d6716e89c9aa94a6743a72edc6e/src/grannyparser.cpp), [grannyloader_i2.cpp](https://github.com/kblaschke/Iris2/blob/c3f53748f3366d6716e89c9aa94a6743a72edc6e/src/grannyloader_i2.cpp)
- Older reader in Iris: [grannyfile.cpp](https://github.com/SiENcE/Iris1/blob/5e174aba34581f2411480a9eab84dfb825843861/src/granny/grannyfile.cpp), [grnitemlist.cpp](https://github.com/SiENcE/Iris1/blob/5e174aba34581f2411480a9eab84dfb825843861/src/granny/grnitemlist.cpp), [grnmeshes.cpp](https://github.com/SiENcE/Iris1/blob/5e174aba34581f2411480a9eab84dfb825843861/src/granny/grnmeshes.cpp), [grnbones.cpp](https://github.com/SiENcE/Iris1/blob/5e174aba34581f2411480a9eab84dfb825843861/src/granny/grnbones.cpp), [grnboneties.cpp](https://github.com/SiENcE/Iris1/blob/5e174aba34581f2411480a9eab84dfb825843861/src/granny/grnboneties.cpp), [grntextures.cpp](https://github.com/SiENcE/Iris1/blob/5e174aba34581f2411480a9eab84dfb825843861/src/granny/grntextures.cpp), [grnanim.cpp](https://github.com/SiENcE/Iris1/blob/5e174aba34581f2411480a9eab84dfb825843861/src/granny/grnanim.cpp), [grnmatrix.cpp](https://github.com/SiENcE/Iris1/blob/5e174aba34581f2411480a9eab84dfb825843861/src/granny/grnmatrix.cpp)
- Forum notes on bones in files of Age of Mythology: [Importing bones](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/granny%20grn%20file%2C%20Importing%20bones_13086.md)
- Forum notes on Sacred: [Some help for Sacred GRN files](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Some%20help%20for%20Sacred%20GRN%20%28model%29%20files%20_1905.md)
- Forum notes on conversion: [Duke Nukem Manhattan Project GRN](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Duke%20Nukem%20Manhattan%20Project%20GRN_12374.md)

## Samples

- [Ultima Online: Third Dawn 2.0.7 beta](https://archive.org/details/UltimaOnlineTMThirdDawn2.0.7BETAPatch53): disc image; folder `uotd/Models/Animals` has for example `Gorillas_silverback_run.grn` (30,488 bytes), `Gorillas_silverback_walk.grn` (30,416 bytes), `Lizards_alligator_brown_idle.grn` (22,172 bytes) and `Llamas_Llama_attack1.grn` (34,312 bytes), dated January and February 2001

## Original software

- [Ultima Online: Third Dawn, public beta test](https://archive.org/details/ultima-online-third-dawn-public-beta-test-cd-usa): 12 January 2001
- [Ultima Online: Third Dawn, Europe](https://archive.org/details/ultimaonlinethirddawneurope): 27 March 2001
- [Age of Mythology, German](https://archive.org/details/aom-d-2_202407): 2002; the models are in `AOM/MODELS/MODELS.BAR` (279,419,350 bytes)
- [Duke Nukem: Manhattan Project, demo](https://archive.org/details/DukeNukemManhattanProject_1020): 2002, `dnmpdemo.zip` (51,098,207 bytes)

These are games that use the format; the toolkit itself was sold to makers of games only.

## Related formats

- [Granny 3D file (GR2)](../g/granny-gr2.md): the format of the second version of the toolkit

## Technical specification

Numbers are little-endian. Integers have 32 bits, and real numbers are 32-bit floats.

**Start of the file**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 64 | not known, perhaps a file signature |
| 64 | 4 | CA5E0000 |
| 68 | 4 | number of sections |
| 72 | 24 | not known, perhaps checksums |

One entry of 20 bytes per section follows:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | type of the section |
| 4 | 4 | not known |
| 8 | 4 | offset of the section, counted from the start of the file |
| 12 | 8 | not known |

| Type | Section |
|---|---|
| CA5E0100 | not known, only in newer files of Ultima Online |
| CA5E0101 | end |
| CA5E0102 | copyright |
| CA5E0103 | objects: all the model data |

**Section.** A section begins with the number of its blocks (4 bytes) and 12 unknown bytes. Then comes a directory with 12 bytes per block:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | type of the block |
| 4 | 4 | offset of its data, counted from the start of the section |
| 8 | 4 | number of blocks that belong to it |

The directory is a tree written out in order: each block is followed at once by the blocks below it. The third number counts all of them at every depth, not only the direct children. No size is stored. The data of a block end where the data of the next block in the directory begin. The directory ends with type CA5EFFFF.

In the following tables only the lower half of the type is given. A block 0F04 holds one number, whose meaning depends on the branch in which it stands.

**Top of the branches**

| Type | Branch |
|---|---|
| 0200 | table of texts |
| 0304 | information on textures |
| 0507 | skeleton |
| 0602 | meshes |
| 0B01 | links between bones and objects |
| 0C01 | bones used by the meshes |
| 0E01 | textures of the triangles |
| 0F03 | objects with their properties |
| 1205 | animations |
| 0A01, 0D01, 1003 | not known |

**Texts (0200).** Number of texts, length of all texts together, then the texts, each closed by a zero byte. Other blocks name a text by its position, starting at 0.

**Objects (0F03).** Each object 0F00 holds keys (0F01) and below each key a value (0F02). A key is one number, the position of a text. A value has two numbers: the first is unknown, the second is again the position of a text. The key `__ObjectName` gives the name of a bone, `__FileName` the path of a texture.

**Mesh (0601).** Its blocks are:

| Type | Content |
|---|---|
| 0801 | corners, 3 floats each |
| 0802 | normals, 3 floats each |
| 0803 | one number (often 3), then 3 floats per entry |
| 0702 | weights of the bones |
| 0901 | triangles |
| 0F04 | number of the mesh |

Block 0803 holds texture coordinates, and the first two floats of an entry are used. If a mesh has two such blocks, Iris2 takes the first as colours and the second as texture coordinates.

A triangle consists of six numbers: three corners, then three normals, all starting at 0.

The weights begin with the number of corners and two unknown numbers. For each corner there follow the number of bones and, for each bone, its number and a float for the weight. This number is a position in the list of blocks 0C0A, not in the skeleton.

**Bones of the meshes (0C01).** Each block 0C0A has 32 bytes: the number of the bone in the skeleton, then seven values that both loaders leave aside. For Age of Mythology a forum user lists after the bone number one float and two points, the least and the greatest corner of a box. That would fill the 28 bytes.

**Texture coordinates of the triangles (0E06).** The block begins with the number of entries. An entry has 16 or 28 bytes, which a reader can only find out by dividing the size of the block by the number of entries.

| Size | Entry |
|---|---|
| 16 | one unknown number, then the position of the texture coordinates for each of the three corners |
| 28 | one number, probably that of the triangle, then two numbers per corner, of which the second gives the texture coordinates |

**Information on textures (0304).** Block 0303 holds width, height and depth as three numbers. The number in 0F04 leads to an object. It starts at 1. The text under `__FileName` of that object is the path of the picture, which lies in a file of its own.

**Bone (0506)**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | number of the parent; the topmost bone names itself |
| 4 | 12 | position, 3 floats |
| 16 | 16 | rotation as a quaternion in the order x, y, z, w |
| 32 | 36 | matrix of 3 × 3 floats; the forum notes call it a scale |

Position and rotation are relative to the parent. Bones are numbered from 0 in the order of the file. The name of a bone is found in four steps:

1. The list 0C02 has one number per bone.
2. This number, less 1, is a position among the 0F04 blocks of branch 0B01.
3. The number found there, less 1, is a position among the objects.
4. The object's `__ObjectName` is the name.

**Animation of a bone (1204)**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | position in the 0F04 blocks of branch 0B01, starting at 1 |
| 4 | 20 | not known |
| 24 | 4 | number of positions, p |
| 28 | 4 | number of rotations, r |
| 32 | 4 | number of scales, s |
| 36 | 16 | not known |
| 52 | 4 p | times of the positions, floats |
|  | 4 r | times of the rotations, floats |
|  | 4 s | times of the scales, floats |
|  | 12 p | positions, 3 floats each |
|  | 16 r | rotations, 4 floats each |
|  | 12 s | scales, 3 floats each |

Iris doesn't name the third set of keys, and Iris2 isn't sure that it means scale. Animations are kept in files of their own. A program joins them to a model by the names of the bones.

## Open questions and notes

- The two readers come from the same group of developers, so they aren't fully independent.
- What the first 64 bytes mean, and whether the 24 bytes after the number of sections are checksums, isn't known.
- The source of neither reader tells which way the axes point or in which order the corners of a triangle run.
- The unknown values of the bone links are explained only by a guess in the forum.

## Sources

- [grannyparser.h](https://github.com/kblaschke/Iris2/blob/c3f53748f3366d6716e89c9aa94a6743a72edc6e/include/grannyparser.h)
- [grannyparser.cpp](https://github.com/kblaschke/Iris2/blob/c3f53748f3366d6716e89c9aa94a6743a72edc6e/src/grannyparser.cpp)
- [grannyloader_i2.cpp](https://github.com/kblaschke/Iris2/blob/c3f53748f3366d6716e89c9aa94a6743a72edc6e/src/grannyloader_i2.cpp)
- [grannyfile.cpp](https://github.com/SiENcE/Iris1/blob/5e174aba34581f2411480a9eab84dfb825843861/src/granny/grannyfile.cpp)
- [grnitemlist.cpp](https://github.com/SiENcE/Iris1/blob/5e174aba34581f2411480a9eab84dfb825843861/src/granny/grnitemlist.cpp)
- [grnmeshes.cpp](https://github.com/SiENcE/Iris1/blob/5e174aba34581f2411480a9eab84dfb825843861/src/granny/grnmeshes.cpp)
- [grnbones.cpp](https://github.com/SiENcE/Iris1/blob/5e174aba34581f2411480a9eab84dfb825843861/src/granny/grnbones.cpp)
- [grnboneties.cpp](https://github.com/SiENcE/Iris1/blob/5e174aba34581f2411480a9eab84dfb825843861/src/granny/grnboneties.cpp)
- [grntextures.cpp](https://github.com/SiENcE/Iris1/blob/5e174aba34581f2411480a9eab84dfb825843861/src/granny/grntextures.cpp)
- [grnanim.cpp](https://github.com/SiENcE/Iris1/blob/5e174aba34581f2411480a9eab84dfb825843861/src/granny/grnanim.cpp)
- [grnmatrix.cpp](https://github.com/SiENcE/Iris1/blob/5e174aba34581f2411480a9eab84dfb825843861/src/granny/grnmatrix.cpp)
- [Importing bones](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/granny%20grn%20file%2C%20Importing%20bones_13086.md)
- [Some help for Sacred GRN files](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Some%20help%20for%20Sacred%20GRN%20%28model%29%20files%20_1905.md)
- [Duke Nukem Manhattan Project GRN](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Duke%20Nukem%20Manhattan%20Project%20GRN_12374.md)
