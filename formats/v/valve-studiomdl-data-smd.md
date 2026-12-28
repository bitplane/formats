---
id: valve-studiomdl-data-smd
name: "Valve studiomdl data (SMD, VTA)"
also_known_as: ["SMD", "Studiomdl Data", "VTA"]
kinds: ["3D model or scene", "animation"]
extensions: ["smd", "vta"]
mime_types: []
platforms: ["Windows"]
developers: ["Valve"]
first_released: "<=1998"
date_basis: "sourced limit: the release of Half-Life"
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

# Valve studiomdl data (SMD, VTA)

The text format from which Valve's program `studiomdl` builds the models of Half-Life and later games. An SMD file has either the triangles of a model with their bones, or one movement of these bones. The modeller exports one file for the shape and one for each movement, and a script with the ending `.qc` ties them together. A VTA file has the same form and holds shape keys, for faces for example.

## How to recognise it

A text file whose first line is `version 1`, with the lines `nodes`, `skeleton` and mostly `triangles` after it.

## Versions and variants

| Ending | Content |
|---|---|
| smd, shape | `nodes`, `skeleton` with one moment, `triangles` |
| smd, movement | `nodes`, `skeleton` with one block for each frame |
| vta | `vertexanimation` in place of `triangles` |

## What opens it

| Program | What it does |
|---|---|
| Assimp | open-source library; reads SMD and VTA |
| studiomdl | Valve's compiler; its source for Half-Life is public |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [studiomdl.c, Half-Life SDK](https://github.com/ValveSoftware/halflife/blob/b1b5cf5892918535619b2937bb927e46cb097ba1/utils/studiomdl/studiomdl.c): the program for which the files are made
- [SMDLoader.cpp of Assimp](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/SMD/SMDLoader.cpp)

## Samples

- [Half-Life SDK 1.0](https://archive.org/details/goldsrc_hlsdk): the folder `Monster Models` in `HLPROSDK.rar`, such as `Aflock_reference.smd` (11,700 bytes, a shape) and `Aflock_fly1.smd` (39,639, a movement)
- Test files of Assimp: [`triangle.smd`](https://github.com/assimp/assimp/blob/443680bc3b414fe2044114676067eeb1ee177d17/test/models/SMD/triangle.smd) (221 bytes), [`holy_grailref.smd`](https://github.com/assimp/assimp/blob/443680bc3b414fe2044114676067eeb1ee177d17/test/models/SMD/holy_grailref.smd) (262,575) and [`WusonSMD.smd`](https://github.com/assimp/assimp/blob/443680bc3b414fe2044114676067eeb1ee177d17/test/models/SMD/WusonSMD.smd) (921,770)

## Original software

- [Half-Life SDK](https://archive.org/details/goldsrc_hlsdk), Valve, versions 1.0 to 2.1, Windows. `HLPROSDK.rar` of version 1.0 has `studiomdl.exe` of 6 April 1999

## Related formats

- [Quake and Half-Life map (BSP 29 and 30)](../q/quake-bsp.md): the maps of the same game
- [Half-Life / Quake WAD texture (MIP)](../h/half-life-quake-wad-texture.md): textures of the maps
- [Valve Data Model Exchange (DMX)](../v/valve-dmx-data-model-exchange.md): its successor for the Source engine
- [Source engine model (MDL)](../v/valve-source-model-mdl.md): the compiled model of the later engine

## Technical specification

The file consists of lines. A section begins with its name on a line and ends with a line `end`. In all lists a bone goes by the number that `nodes` gives it; the first is 0.

| Section | Lines |
|---|---|
| `version` | the number 1, on the same line |
| `nodes` | number of the bone, name in double quotes, number of the parent bone or -1 |
| `skeleton` | `time n` begins frame n; then for each bone: number, position x y z, rotation about x y z in radians |
| `triangles` | four lines for each triangle: the name of the texture file, then three corners |
| `vertexanimation` | `time n` begins shape n; then lines with a corner number, position x y z and normal x y z |

A corner is a line with nine numbers: bone, position x y z, normal x y z, texture position u v. Positions are in the space of the model, not of the bone; the compiler moves them into the space of the bone itself. Position and rotation of a bone in `skeleton` are relative to its parent.

The Half-Life compiler compares the word `end` together with the line break and stops with an error if a corner does not have the nine numbers. In the later form for the Source engine, more numbers may follow at the end of the line: a count, and then pairs of bone and weight. Assimp reads both.

## Open questions and notes

The version for the Source engine was read from Assimp only, as Valve's page on SMD refuses automated readers. Which way round the corners of a triangle go was not checked; the compiler has a switch, `flip_triangles`, that turns them.

## Sources

- Date: <https://en.wikipedia.org/wiki/Half-Life_%28video_game%29>
- [studiomdl.c, Half-Life SDK](https://github.com/ValveSoftware/halflife/blob/b1b5cf5892918535619b2937bb927e46cb097ba1/utils/studiomdl/studiomdl.c)
- [SMDLoader.cpp of Assimp](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/SMD/SMDLoader.cpp)
