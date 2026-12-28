---
id: ghoul-2-glm-gla
name: "Ghoul 2 model and animation (GLM, GLA)"
also_known_as: ["GLM", "GLA", "Ghoul II", "Ghoul2"]
kinds: ["3D model or scene", "animation"]
extensions: ["glm", "gla"]
mime_types: []
platforms: ["Windows", "Classic Mac OS", "macOS", "Xbox", "GameCube"]
developers: ["Raven Software"]
first_released: "<=2002"
date_basis: "sourced limit: the first games that used it, Star Wars Jedi Knight II: Jedi Outcast and Soldier of Fortune II"
registry_ids:
  just_solve: "GLM"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Ghoul 2 model and animation (GLM, GLA)

Raven Software's own model format for its games built on the engine of Quake III Arena. It was used in Star Wars Jedi Knight II: Jedi Outcast, Soldier of Fortune II: Double Helix and Star Wars Jedi Knight: Jedi Academy. A `.glm` holds the mesh of a figure in several levels of detail; a `.gla` holds the skeleton and all movements, and is shared by many figures. Parts can be switched off or cut away while the game runs.

## How to recognise it

`.glm` starts with `2LGM`, `.gla` with `2LGA`. The version number 6 follows in 4 bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Blender Jedi Academy Tools | import and export for Blender |
| OpenJK | the games' engine, continued by the community |
| ModView and Assimilate | Raven's own viewer and list editor, with source in OpenJK-Tools |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Raven's own header, from the released source of the games: [`mdx_format.h`](https://github.com/JACoders/OpenJK/blob/e0d2d8ed1901bd274dfff43bfd8ec293e069714b/code/rd-common/mdx_format.h)
- Packing of the bone matrices in the same source: [`matcomp.cpp`](https://github.com/JACoders/OpenJK/blob/e0d2d8ed1901bd274dfff43bfd8ec293e069714b/code/qcommon/matcomp.cpp)
- Independent Python code: [`JAG2GLM.py`](https://github.com/mrwonko/Blender-Jedi-Academy-Tools/blob/2316d7615ebadf6e09c6479433f74b3a555698f0/JAG2GLM.py) and [`JAG2GLA.py`](https://github.com/mrwonko/Blender-Jedi-Academy-Tools/blob/2316d7615ebadf6e09c6479433f74b3a555698f0/JAG2GLA.py)
- Overviews at Just Solve: [GLM](http://fileformats.archiveteam.org/wiki/GLM) and [GLA](http://fileformats.archiveteam.org/wiki/GLA)

## Samples

None recorded yet.

## Original software

- [Jedi Academy, demo and tools](https://archive.org/details/jedi-academy): `JediAcademyDemo.exe` (195,892,094 bytes) and `ja_modelsandanimation.zip` (18,728,866 bytes) with ModView, a viewer for the models
- [Soldier of Fortune II, single player demo](https://archive.org/details/so-f-2-sp-demo): `SoF2 SP Demo.exe` (143,531,627 bytes)
- [Soldier of Fortune II, multiplayer test](https://archive.org/details/sof2test): 5 April 2002, `Sof2MPTest.exe` (53,558,934 bytes)
- [Soldier of Fortune II](https://archive.org/details/soldier-of-fortune-II-double-helix-2x-cd): 2002, two discs
- [Jedi Academy on Steam](https://store.steampowered.com/app/6020/): sold for Windows
- [Jedi Outcast on Steam](https://store.steampowered.com/app/6030/): sold for Windows

The files are not visible in the file lists.

## Related formats

- [Raven ROFF (rotation and origin file)](../r/raven-roff.md) – recorded movements of whole objects, from the same maker

## Technical specification

Numbers have the low byte first. Names are padded with zero bytes. Matrices have three rows of four floating-point numbers; the fourth column is the position.

**GLM, head (164 bytes):**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | mark `2LGM` |
| 4 | 4 | version, 6 |
| 8 | 64 | name |
| 72 | 64 | name of the `.gla` file, without its ending |
| 136 | 4 | used by the game |
| 140 | 4 | number of bones, which must agree with the `.gla` |
| 144 | 4 | number of levels of detail |
| 148 | 4 | offset of the first level |
| 152 | 4 | number of parts (surfaces) |
| 156 | 4 | offset of the tree of parts |
| 160 | 4 | length of the file |

A table with one offset of 4 bytes for each part follows. The offsets count from the start of this table and lead to the entries of the tree:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 64 | name of the part |
| 64 | 4 | flags: 1 = point for attaching things, 2 = switched off |
| 68 | 64 | name of the material or texture |
| 132 | 4 | used by the game |
| 136 | 4 | number of the parent, -1 for none |
| 140 | 4 | number of children |
| 144 | 4 × children | their numbers |

Each level of detail starts with its length (4 bytes) and a table of offsets of the parts. These offsets count from the start of the table, not from the start of the level. A part begins with ten numbers of 4 bytes. Offsets in it count from the start of the part:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | 0 |
| 4 | 4 | number of the part |
| 8 | 4 | offset back to the head of the file, negative |
| 12 | 4 | number of points |
| 16 | 4 | offset of the points |
| 20 | 4 | number of triangles |
| 24 | 4 | offset of the triangles |
| 28 | 4 | number of bones the part uses, up to 32 |
| 32 | 4 | offset of the list of these bones |
| 36 | 4 | length of the part |

A triangle has three point numbers of 4 bytes. All points come first, with 32 bytes each, then two floating-point texture coordinates for each point:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 12 | normal |
| 12 | 12 | position |
| 24 | 4 | bits: see below |
| 28 | 4 | the low 8 bits of up to four weights |

| Bits | Meaning |
|---|---|
| 0–19 | four numbers of 5 bits each, places in the part's list of bones |
| 20–27 | the upper 2 bits of each of the four weights |
| 28–29 | not used |
| 30–31 | number of weights less one |

A weight is its 10 bits divided by 1023. The last weight of a point is not taken from the file: it is what is missing to 1.

**GLA, head (100 bytes):**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | mark `2LGA` |
| 4 | 4 | version, 6 |
| 8 | 64 | name |
| 72 | 4 | scale the skeleton was made with, 0 in older files |
| 76 | 4 | number of frames |
| 80 | 4 | offset of the frames |
| 84 | 4 | number of bones |
| 88 | 4 | offset of the pool of packed bones |
| 92 | 4 | offset of the skeleton |
| 96 | 4 | length of the file |

A table of offsets, counted from its own start, leads to the bones:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 64 | name |
| 64 | 4 | flags: 1 = always work out this bone |
| 68 | 4 | number of the parent, -1 for none |
| 72 | 48 | matrix of the bone at rest |
| 120 | 48 | its inverse |
| 168 | 4 | number of children |
| 172 | 4 × children | their numbers |

A frame holds for each bone a number of 3 bytes, which picks an entry of the pool. The whole block of frames is filled up to a multiple of 4 bytes. An entry of the pool has seven numbers of 2 bytes: a quaternion in the order w, x, y, z and a position x, y, z. A part of the quaternion is the number divided by 16383, less 2; a coordinate is the number divided by 64, less 512.

## Open questions and notes

- The Blender tool has been worked on with an AI assistant in later years; the files named here were compared with Raven's own header.

## Sources

- Date: <https://en.wikipedia.org/wiki/Star_Wars_Jedi_Knight_II:_Jedi_Outcast>
- [`mdx_format.h`](https://github.com/JACoders/OpenJK/blob/e0d2d8ed1901bd274dfff43bfd8ec293e069714b/code/rd-common/mdx_format.h)
- [`matcomp.cpp`](https://github.com/JACoders/OpenJK/blob/e0d2d8ed1901bd274dfff43bfd8ec293e069714b/code/qcommon/matcomp.cpp)
- [`JAG2GLM.py`](https://github.com/mrwonko/Blender-Jedi-Academy-Tools/blob/2316d7615ebadf6e09c6479433f74b3a555698f0/JAG2GLM.py)
- [`JAG2GLA.py`](https://github.com/mrwonko/Blender-Jedi-Academy-Tools/blob/2316d7615ebadf6e09c6479433f74b3a555698f0/JAG2GLA.py)
- [GLM](http://fileformats.archiveteam.org/wiki/GLM)
- [GLA](http://fileformats.archiveteam.org/wiki/GLA)
