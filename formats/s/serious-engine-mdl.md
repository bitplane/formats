---
id: serious-engine-mdl
name: "Serious Engine model (MDL)"
also_known_as: ["Serious Sam model", "MDAT"]
kinds: ["3D model or scene", "animation"]
extensions: ["mdl"]
mime_types: []
platforms: ["Windows"]
developers: ["Croteam"]
first_released: "<=2001"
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

# Serious Engine model (MDL)

Models of the first Serious Sam games: monsters, weapons and things to pick up. The movement is stored as a row of complete shapes, much as in Quake.

## How to recognise it

The file begins with `MDAT` and then a version such as `V010`.

## Versions and variants

The engine reads the versions `V002` to `V010`. Each added something: collision boxes, places for attached parts, a more exact form of the points, reflections and so on. The form below is `V010`.

The points come in two forms. `AFVX` uses one byte for each coordinate, `AV17` uses two.

## What opens it

| Program | What it does |
|---|---|
| Serious Engine | the source of the engine and of its model editor is public |
| Serious-Engine-Formats | a description that the tool Kaitai Struct can turn into a reader |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Serious Engine: the code that reads and writes the file](https://github.com/Croteam-official/Serious-Engine/blob/b408e88a16fd01aa1cfd0e0a999c86c2c1437c9e/Sources/Engine/Models/Model.cpp)
- [Serious-Engine-Formats: a separate description of V010](https://github.com/zcaliptium/Serious-Engine-Formats/blob/2d50fe511b450169df49bb590b76d235a966ee2b/SE1_MDL.ksy)

## Samples

None recorded yet.

## Original software

- [Serious Sam Test 1](https://archive.org/details/samtest_05292000) (Croteam, 29 May 2000, Windows)
- [Serious Sam: The First Encounter, special demo disc](https://archive.org/details/SeriousSamDemoSpecialEdition) (13 June 2001, Windows)
- [Serious Sam: The First Encounter 1.00](https://archive.org/details/serious-sam-the-first-encounter-jp-2001-win-1.00) (2001, Windows): the Japanese edition
- [Serious Engine, source](https://github.com/Croteam-official/Serious-Engine/tree/b408e88a16fd01aa1cfd0e0a999c86c2c1437c9e) (Croteam): the maker's repository

## Related formats

- [Quake MDL](../q/quake-mdl.md), [Neverwinter Nights model (MDL)](../n/neverwinter-nights-mdl.md), [3D GameStudio MDL](../0-9/3d-gamestudio-mdl.md): other formats with the same ending

## Technical specification

Numbers are little-endian. Most parts begin with four letters and a 32-bit size.

| Part | Contents |
|---|---|
| `MDAT`, `V010` | mark and version, without a size |
| flags | 32 bits, without a mark |
| `IVTX`, `IFRM` | number of points, number of shapes |
| `AV17` or `AFVX` | the points of all shapes, one shape after the other |
| `AFIN` | a box around each shape: six floats |
| `AMMV` | the points once more as three floats |
| `AVMK` | 32 bits for each point: the levels of detail in which it is used |
| `IMIP`, `FMIP` | number of levels of detail, and 32 floats that say when to switch |
| levels | see below |
| `PTC2` | 32 patches: extra pictures that can be laid on the model |
| `STXW`, `STXH` | width and height of the texture |
| four parts without a mark | shadow quality (32 bits), size (three floats), centre (three floats), and the number of collision boxes with two corners and a name each |
| `COLI` | how collisions are handled |
| attached parts | a count; for each three point numbers that fix its axes, and a position |
| `ICLN` | names of colours |
| `ADAT` | the movements |
| four colours | diffuse, reflection, specular and bump, 32 bits each |

A point:

| Bytes in `AV17` | Bytes in `AFVX` | Meaning |
|---|---|---|
| 6 | 3 | x, y, z as signed numbers |
| 2 | 1 | normal. `AV17` stores two angles, `AFVX` a number in a fixed table. |

The real place of a point is the stored number times the size plus the centre, for each axis.

When the engine turns the 16-bit form into the 8-bit form it drops the lower eight bits and multiplies the size by 256.

A level of detail has:

1. `IPOL` with the number of polygons.
2. The polygons. Each is `MDP2`, the number of corners, a point number and a texture point number for each corner, flags, a colour and the number of its surface. There is no size after `MDP2`.
3. The number of texture points and `TXV2`, the points.
4. The number of surfaces, and the surfaces with name, shading, transparency, colours and a list of their polygons.
5. Flags, and data on the patches.

`ADAT` has a count but no size. Each movement has a name of 32 bytes, the seconds per frame, the number of frames, and a list of shape numbers. A shape can be used by several movements.

## Open questions and notes

- The separate description gives the time per frame as a whole number. The engine writes a float.

## Sources

- Date: <https://en.wikipedia.org/wiki/Serious_Sam:_The_First_Encounter>
- [Serious Engine: the code that reads and writes the file](https://github.com/Croteam-official/Serious-Engine/blob/b408e88a16fd01aa1cfd0e0a999c86c2c1437c9e/Sources/Engine/Models/Model.cpp)
- [Serious-Engine-Formats: a separate description of V010](https://github.com/zcaliptium/Serious-Engine-Formats/blob/2d50fe511b450169df49bb590b76d235a966ee2b/SE1_MDL.ksy)
