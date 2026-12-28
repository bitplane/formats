---
id: warcraft-3-mdx-mdl
name: "Warcraft III model (MDX, MDL)"
also_known_as: ["MDLX", "Blizzard model"]
kinds: ["3D model or scene", "animation"]
extensions: ["mdx", "mdl"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["Blizzard Entertainment"]
first_released: "<=2002"
date_basis: "sourced limit: the year of the game"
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

# Warcraft III model (MDX, MDL)

Models of the strategy game Warcraft III: units, buildings, trees and effects. MDX is the binary form that the game ships with. MDL holds the same things as text.

## How to recognise it

An MDX file begins with `MDLX`, usually followed by the chunk `VERS`. An MDL file is text and has a block `Version` with the line `FormatVersion`.

## Versions and variants

| Version number | Used by |
|---|---|
| 800 | the original game |
| 900 and above | Warcraft III: Reforged. Adds shaders, levels of detail, tangents and skin weights. |

One reader handles version 1100, which gives each layer a list of textures, and 1400 as well.

## What opens it

| Program | What it does |
|---|---|
| mdx-m3-viewer | shows the models in a web browser and can write both forms |
| HiveWE | a map editor that reads MDX |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [mdx-m3-viewer: list of the chunks](https://github.com/flowtsohg/mdx-m3-viewer/blob/2ff0bc00c6363f425016e23d88c0fb2929d3b3cc/src/parsers/mdlx/model.ts)
- [mdx-m3-viewer: geometry](https://github.com/flowtsohg/mdx-m3-viewer/blob/2ff0bc00c6363f425016e23d88c0fb2929d3b3cc/src/parsers/mdlx/geoset.ts)
- [mdx-m3-viewer: nodes](https://github.com/flowtsohg/mdx-m3-viewer/blob/2ff0bc00c6363f425016e23d88c0fb2929d3b3cc/src/parsers/mdlx/genericobject.ts)
- [mdx-m3-viewer: tracks of an animation](https://github.com/flowtsohg/mdx-m3-viewer/blob/2ff0bc00c6363f425016e23d88c0fb2929d3b3cc/src/parsers/mdlx/animations.ts)
- [mdx-m3-viewer: material layers](https://github.com/flowtsohg/mdx-m3-viewer/blob/2ff0bc00c6363f425016e23d88c0fb2929d3b3cc/src/parsers/mdlx/layer.ts)
- [HiveWE: a second reader](https://github.com/stijnherfst/HiveWE/blob/8c3d323f3b54b36b32b0289d4a7641daed68e01a/src/file_formats/mdx/mdx_reader.cpp)

## Samples

- [`2539_XemnasPerfectMDL.rar`](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/file/2539_XemnasPerfectMDL.rar) (253,116 bytes): a model as MDL with its textures, made by a player, from a topic of the XeNTaX forum

## Original software

- [Warcraft III: Reign of Chaos, demo](https://archive.org/details/WarcraftIiiReignOfChaosDemo), Blizzard Entertainment, 2002, Windows, installer

## Related formats

None known.

## Technical specification

Numbers are little-endian. After `MDLX` come chunks: four letters, a 32-bit size without these eight bytes, and the data.

| Chunk | Contents |
|---|---|
| `VERS` | version number |
| `MODL` | name (80 bytes), name of an animation file (260 bytes), bounds, blend time |
| `SEQS` | the movements, 132 bytes each |
| `GLBS` | lengths of loops that run on their own, 32 bits each |
| `TEXS` | textures, 268 bytes each |
| `MTLS` | materials with their layers |
| `TXAN` | moving textures |
| `GEOS` | geometry |
| `GEOA` | colour and visibility of the geometry over time |
| `BONE`, `HELP` | bones and helper points |
| `LITE` | lights |
| `ATCH` | points where something can be attached |
| `PIVT` | the centre of rotation of every node, three floats each |
| `PREM`, `PRE2`, `CORN` | sources of particles; `CORN` only in Reforged |
| `RIBB` | ribbons |
| `CAMS` | cameras |
| `EVTS` | events such as sounds and footprints |
| `CLID` | shapes for clicking and collision |
| `FAFX` | names of files for faces, 340 bytes each, in Reforged |
| `BPOS` | a rest position for each node, 12 floats each, in Reforged |

**Bounds** are seven floats: a radius, the smallest x, y, z and the largest x, y, z.

**A movement** holds:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 80 | name |
| 80 | 8 | first and last time |
| 88 | 4 | speed of the unit, a float |
| 92 | 4 | 1 if it doesn't repeat |
| 96 | 4 | rarity, a float |
| 100 | 4 | sync point |
| 104 | 28 | bounds |

**A texture** holds a replaceable number (4 bytes; for example for the colour of the player), a file name (260) and flags for repeating (4).

### Geometry

`GEOS` holds pieces, each with its size in front. The size counts itself. A piece is a row of small lists. Each list has four letters and the number of its entries:

| List | Entry |
|---|---|
| `VRTX` | point, three floats |
| `NRMS` | normal, three floats |
| `PTYP` | kind of a group of faces, 32 bits |
| `PCNT` | number of corners in the group, 32 bits |
| `PVTX` | corners, 16 bits each |
| `GNDX` | for each point the number of its group of bones, one byte |
| `MTGC` | number of bones in each group, 32 bits |
| `MATS` | the bones of all groups in a row, 32 bits |

Then come the number of the material, a selection group and a selection flag, 32 bits each; from version 900 on a level of detail and a name of 80 bytes; the bounds of the piece; and a count with bounds for each movement. Reforged can add `TANG` (four floats per point) and `SKIN` (bones and weights). At the end stand `UVAS` with a count, and for each set `UVBS` with a count and two floats per point.

### Nodes and animation

Bones, lights and the like begin with the same data: size, name (80 bytes), number of the node, number of its parent, flags, and tracks.

A track begins with a four-letter name, the number of keys, a kind of interpolation, and the number of a global loop. A key is a time and a value. With kinds above 1 an incoming and an outgoing tangent follow the value.

### The text form

MDL writes the same parts as named blocks with braces: `Version`, `Model`, `Sequences`, `Textures`, `Materials`, `Geoset`, `Bone`, `PivotPoints` and so on.

## Open questions and notes

- The two readers were compared for the chunk `GEOS` and the material layers, and agree there. The other chunks were read from mdx-m3-viewer only.

## Sources

- Date: <https://en.wikipedia.org/wiki/Warcraft_III:_Reign_of_Chaos>
- [mdx-m3-viewer: list of the chunks](https://github.com/flowtsohg/mdx-m3-viewer/blob/2ff0bc00c6363f425016e23d88c0fb2929d3b3cc/src/parsers/mdlx/model.ts)
- [mdx-m3-viewer: geometry](https://github.com/flowtsohg/mdx-m3-viewer/blob/2ff0bc00c6363f425016e23d88c0fb2929d3b3cc/src/parsers/mdlx/geoset.ts)
- [mdx-m3-viewer: nodes](https://github.com/flowtsohg/mdx-m3-viewer/blob/2ff0bc00c6363f425016e23d88c0fb2929d3b3cc/src/parsers/mdlx/genericobject.ts)
- [mdx-m3-viewer: tracks of an animation](https://github.com/flowtsohg/mdx-m3-viewer/blob/2ff0bc00c6363f425016e23d88c0fb2929d3b3cc/src/parsers/mdlx/animations.ts)
- [mdx-m3-viewer: material layers](https://github.com/flowtsohg/mdx-m3-viewer/blob/2ff0bc00c6363f425016e23d88c0fb2929d3b3cc/src/parsers/mdlx/layer.ts)
- [HiveWE: a second reader](https://github.com/stijnherfst/HiveWE/blob/8c3d323f3b54b36b32b0289d4a7641daed68e01a/src/file_formats/mdx/mdx_reader.cpp)
