---
id: unreal-vertex-mesh
name: "Unreal vertex mesh (_d.3d, _a.3d)"
also_known_as: ["Unreal 3D mesh", "LodMesh source files"]
kinds: ["3D model or scene", "animation"]
extensions: ["3d", "uc"]
mime_types: []
platforms: ["Windows"]
developers: ["Epic Games"]
first_released: "<=1998"
date_basis: "sourced limit: the year of Unreal"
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

# Unreal vertex mesh (_d.3d, _a.3d)

Figures and objects for the first Unreal games, as they are given to the editor. A model is two files: `name_d.3d` has the triangles and `name_a.3d` the positions of all points for every frame. A third file, `name.uc`, is a script that tells the editor how to import them. There are no bones: a movement is a series of complete poses.

## How to recognise it

There is no signature. Look for a pair of files whose names end in `_d.3d` and `_a.3d`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Assimp | open library; needs all three files next to each other |
| UnrealEd | the editor of the game imports the files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PantherD: description of the format](https://paulbourke.net/dataformats/unreal/)
- [Assimp: the reader](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/Unreal/UnrealLoader.cpp)

## Samples

- Test files of Assimp: [`box_a.3d`](https://github.com/assimp/assimp/blob/443680bc3b414fe2044114676067eeb1ee177d17/test/models/3D/box_a.3d) (964 bytes), [`box_d.3d`](https://github.com/assimp/assimp/blob/443680bc3b414fe2044114676067eeb1ee177d17/test/models/3D/box_d.3d) (240) and [`box.uc`](https://github.com/assimp/assimp/blob/443680bc3b414fe2044114676067eeb1ee177d17/test/models/3D/box.uc) (634)
- Assimp, files that aren't under its free licence: [`mar_rifle_a.3d`](https://github.com/assimp/assimp/blob/443680bc3b414fe2044114676067eeb1ee177d17/test/models-nonbsd/3D/mar_rifle_a.3d) (50,524 bytes) and [`mar_rifle_d.3d`](https://github.com/assimp/assimp/blob/443680bc3b414fe2044114676067eeb1ee177d17/test/models-nonbsd/3D/mar_rifle_d.3d) (9,200)

## Original software

- [Unreal](https://archive.org/details/Epic_Megagames_Unreal_Win95_1998_Eng), Epic MegaGames, 1998, Windows, disc image: with the editor (`UnrealEd.exe`)

## Related formats

- [Quake MDL](../q/quake-mdl.md) and [MD2 model (Quake II)](../q/quake-2-md2.md): other formats that store complete poses
- [Unreal texture (UTX)](../u/unreal-texture.md): pictures of the same game

## Technical specification

Numbers are little-endian.

**`_d.3d`, header (48 bytes):**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of triangles |
| 2 | 2 | number of points |
| 4 | 2 | rotation; not used |
| 6 | 2 | frame; not used |
| 8 | 12 | normal; not used |
| 20 | 4 | fixed scale; not used |
| 24 | 12 | not used |
| 36 | 12 | not known |

**Triangle (16 bytes):**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 6 | numbers of the three points, counted from 0 (16 bits each) |
| 6 | 1 | type, see below |
| 7 | 1 | colour, for triangles without a texture |
| 8 | 6 | texture coordinates u and v of each corner (1 byte each) |
| 14 | 1 | number of the texture |
| 15 | 1 | flags; not used |

Types: 0 normal, 1 visible from both sides, 2 translucent, 3 with holes ("masked"), 4 modulated, 8 an invisible triangle that marks where the weapon is held.

**`_a.3d`:** number of frames (16 bits) and size of a frame in bytes (16 bits), then the frames. A frame has 32 bits for each point:

| Bits | Meaning |
|---|---|
| 0–10 | x, 11 bits with sign |
| 11–21 | y, 11 bits with sign |
| 22–31 | z, 10 bits with sign |

A program that writes such a file multiplies x and y by 8 and z by 4 first, according to PantherD.

**The script** has lines that start with `#exec`:

| Command | Purpose |
|---|---|
| `#exec MESH IMPORT` | names the mesh and the two files (`ANIVFILE`, `DATAFILE`) |
| `#exec MESH ORIGIN` | moves and turns it |
| `#exec MESH SEQUENCE` | gives a name to a range of frames |
| `#exec TEXTURE IMPORT` | reads a picture, often a PCX file |
| `#exec MESHMAP SCALE` | scale in x, y and z |
| `#exec MESHMAP SETTEXTURE` | puts a picture in place of a texture number |

## Open questions and notes

PantherD worked the format out; it isn't a text by Epic. Assimp uses the packed coordinates as they are and doesn't divide by 8 or 4; the scale in the script is meant to correct their size.

Later Unreal games use other files (PSK and PSA) for models with bones.

## Sources

- Date: <https://en.wikipedia.org/wiki/Unreal_(1998_video_game)>
- [PantherD: description of the format](https://paulbourke.net/dataformats/unreal/)
- [Assimp: the reader](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/Unreal/UnrealLoader.cpp)
