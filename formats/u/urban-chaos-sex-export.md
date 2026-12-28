---
id: urban-chaos-sex-export
name: "Urban Chaos model text (SEX)"
also_known_as: ["Mucky Foot SEX export"]
kinds: ["3D model or scene"]
extensions: ["sex"]
mime_types: []
platforms: ["Windows"]
developers: ["Mucky Foot Productions"]
first_released: "<=1999"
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

# Urban Chaos model text (SEX)

A text format in which Mucky Foot, the makers of Urban Chaos, brought models from 3D Studio Max into the editor of their game. The game itself reads another form that the editor writes.

## How to recognise it

A text file with lines such as `Triangle mesh: `, `Material: DiffuseRGB (`, `Vertex: (` and `Face: Material `. Lines that begin with `#` are remarks.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Editor of Urban Chaos | its source is public; imports the files |
| Game Extractor | shows the models |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Reader in the editor of the game, functions `read_sex` and `read_multi_sex`: [prim_edit.cpp](https://github.com/dizzy2003/MuckyFoot-UrbanChaos/blob/81aa5cfe18ef7fe2d1b1f9911bd33a47c22d5390/fallen/Editor/Source/prim_edit.cpp)
- Game Extractor: [Viewer_SEX.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_SEX.java)

## Samples

None recorded yet.

## Original software

- [Urban Chaos](https://archive.org/details/urban-chaos), Mucky Foot Productions, 1999, Windows, disc image
- [Urban Chaos, Beta 2](https://archive.org/details/redump-id-99177), Windows, European, disc image
- [Source of the game](https://github.com/dizzy2003/MuckyFoot-UrbanChaos/tree/81aa5cfe18ef7fe2d1b1f9911bd33a47c22d5390), published later, with the editor

## Related formats

- [Urban Chaos TXC textures](../u/urban-chaos-txc.md): textures of the game
- [3D Studio MAX ASCII export (ASE)](../0-9/3d-studio-max-ase.md): the usual text export of 3D Studio Max

## Technical specification

One item per line. `(x,y,z)` stands for floating-point numbers, `n` for whole numbers.

| Line | Meaning |
|---|---|
| `Version: v` | version of the format |
| `Triangle mesh: name` | starts a mesh |
| `Material: DiffuseRGB (r,g,b), Single sided, … alpha, filename name` | a material: colour from 0 to 1, whether both sides are seen (`Double`), kind of transparency (`Additive` is the one the editor asks for), texture file |
| `Pivot: (x,y,z)` | centre of the object |
| `Vertex: (x,y,z)` | a corner point |
| `Texture Vertex: (u,v)` | a pair of texture coordinates |
| `Face: Material n xyz (a,b,c) uv (a,b,c) edge (a,b,c)` | a triangle: material, corner points, texture coordinates, and which edges are visible |

Newer files have `shininess` and `shinstr` with a number each between the colour and the sides. Older faces lack the part `edge`; the editor then takes all edges as visible.

Indices start at 0 and count within the mesh. In the file z points up: the editor swaps y and z. It also turns the order of the corners around and takes 1 − v, because its pictures are stored upside down.

## Open questions and notes

- The visible edges matter because the editor joins two triangles to a four-cornered face where they share a hidden edge.

## Sources

- Date: <https://en.wikipedia.org/wiki/Urban_Chaos>
- [prim_edit.cpp](https://github.com/dizzy2003/MuckyFoot-UrbanChaos/blob/81aa5cfe18ef7fe2d1b1f9911bd33a47c22d5390/fallen/Editor/Source/prim_edit.cpp)
- [Viewer_SEX.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_SEX.java)
