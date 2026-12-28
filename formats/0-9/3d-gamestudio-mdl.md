---
id: 3d-gamestudio-mdl
name: "3D GameStudio MDL"
also_known_as: ["Acknex model", "MDL2", "MDL3", "MDL4", "MDL5", "MDL7"]
kinds: ["3D model or scene", "animation", "texture"]
extensions: ["mdl"]
mime_types: []
platforms: ["Windows"]
developers: ["Conitec Datasystems"]
first_released: "<=1999"
date_basis: "sourced limit: version A4, the first that Assimp names"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# 3D GameStudio MDL

3D GameStudio is a kit for making games, from Conitec. Its engine is called Acknex. Its models began as a variant of Quake's MDL and moved away from it with each version of the program.

## How to recognise it

The first four bytes are `MDL` and a digit: `MDL2`, `MDL3`, `MDL4`, `MDL5` or `MDL7`.

## Versions and variants

| Letters | Program, according to Assimp | Main difference |
|---|---|---|
| `MDL2` | very low versions of A4 | close to Quake |
| `MDL3` | A4 | separate texture coordinates; pictures of 16 bits |
| `MDL4`, `MDL5` | A5 and later | points of 16 bits, more kinds of picture |
| `MDL7` | A7 and later | new layout with groups, bones and materials |

## What opens it

| Program | What it does |
|---|---|
| Assimp | open library; reads all of these |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Assimp: structures of all variants, MDLFileData.h](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/MDL/MDLFileData.h)
- [Assimp: reader, MDLLoader.cpp](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/MDL/MDLLoader.cpp)

## Samples

- [3D GameStudio A5](https://archive.org/details/gamestudio): `.mdl` files of February 2000 in `games/ADEPTUS` of `GAMESTUDIO.ISO`, such as `Sword.mdl`, `book.mdl` and `scorpio1.mdl`, and more in `games/MISSION` (not opened, so the variant is not known)

## Original software

- [3D GameStudio A3 3.963](https://archive.org/details/a3_tools), 1998, for Windows
- [3D GameStudio A4](https://archive.org/details/3dgscd), 2000, a disc published by Sybex, for Windows
- [3D GameStudio A5](https://archive.org/details/gamestudio), 2002, for Windows
- [A6 3D GameStudio 6.40.5](https://archive.org/details/3d-gamestudio-6.40.5), 2003, for Windows
- [Gamestudio A8 on disc](https://archive.org/details/3d-gs-a8), a disc image with more tutorials
- [Download page of the maker](https://3dgamestudio.com/download.php), Gamestudio A8, free version, update 8.47.1

None of them was opened for this page.

## Related formats

- [Quake MDL](../q/quake-mdl.md): the origin of the format
- [3D GameStudio terrain (HMP)](../0-9/3d-gamestudio-hmp.md): landscapes of the same program

## Technical specification

All numbers are little-endian.

**MDL2 to MDL5** use the header of [Quake MDL](../q/quake-mdl.md) with other letters. The field for the timing of copies now holds the number of texture coordinates. Then come skins, texture coordinates, triangles and frames, as in Quake, with these changes:

| Type of skin | Pixels |
|---|---|
| 0 | 8 bits with a palette |
| 2 | 16 bits, 5-6-5 (red, green, blue) |
| 3 | 16 bits, 4-4-4-4 with transparency |
| 10 | as 2, with smaller copies (mipmaps) |
| 11 | as 3, with smaller copies |
| 12 | 24 bits, with smaller copies |
| 13 | 32 bits, with smaller copies |

- In MDL5 a skin has its own size: after the type come the number of bytes, the width and the height.
- A texture coordinate is two signed 16-bit numbers, u and v, in pixels.
- A triangle is six 16-bit numbers: three points, then three texture coordinates.
- From MDL4 on, a point can be packed in three 16-bit numbers, a byte for the normal and a byte of filling.

**MDL7** has a new header: the letters, a version, the number of bones, the number of groups, the size of the data, the sizes of two lists of text about objects, and then ten 16-bit sizes. Those give the size of one bone, skin, colour, material, skin point, triangle, point, frame point, bone movement and frame. A reader should step by these sizes, as they differ between files.

- **Bone:** number of the parent (16 bits, 65535 for none), 2 bytes of filling, x, y, z as floats, and a name if there is room for one.
- **Group:** a type (1 for triangles), the number of deformers, the number of weights, filling, the size of the group, a name of 16 characters, and the numbers of skins, texture coordinates, triangles, points and frames.
- **Skin:** a type, 3 bytes of filling, width, height and a name. Bits of the type: 0x08 smaller copies, 0x10 a material follows, 0x20 a material as text, 0x80 colours of 24 bits.
- **Triangle:** three point numbers, then one or two sets of three texture coordinates with the number of a material.
- **Point:** x, y, z as floats, the number of a bone, and a normal, either as a number in Quake's table or as three floats.
- **Deformer:** says how strongly points follow each bone.
- **Material:** four colours of four floats each and a power for the highlight.

## Open questions and notes

- Assimp names three origins for its knowledge: David Henry's text on Quake's files, the kit for writing add-ons to Conitec's own model editor, and long sessions with a hex editor. So parts of the description above rest on trying files.
- An address on Conitec's site that once described MDL7 no longer works. We have not found an official text.
- We searched for a second reader of the later variants and looked at the first hits only. All of them were copies of Assimp.

## Sources

- Date: <https://en.wikipedia.org/wiki/3D_GameStudio>
- [Assimp: structures of all variants, MDLFileData.h](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/MDL/MDLFileData.h)
- [Assimp: reader, MDLLoader.cpp](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/MDL/MDLLoader.cpp)
