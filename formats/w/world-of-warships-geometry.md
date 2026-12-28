---
id: world-of-warships-geometry
name: "World of Warships geometry (.geometry)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["geometry"]
mime_types: []
platforms: ["Windows"]
developers: ["Wargaming"]
first_released: "<=2015"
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

# World of Warships geometry (.geometry)

Mesh file of the naval game World of Warships. One file can hold the corner points of many parts of a ship, merged into a few large buffers. The materials and the tree of parts are not in it; other files of the game have them. Two further sections hold shapes for collisions and for armour.

## How to recognise it

There is no mark. The seventh field, 8 bytes at offset 24, holds 72, the length of the header.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| wows-model-exporter | exports the models of the game |
| Game Extractor | shows files whose buffers are not packed |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description by the makers of wows-model-exporter: [GEOMETRY.md](https://github.com/wows-tools/wows-model-exporter/blob/284fd8fdbb1b6b90dbaa3872ed47c2917a00446d/GEOMETRY.md)
- Game Extractor: `Viewer_PKG_8_GEOMETRY.java` [source](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PKG_8_GEOMETRY.java)

## Samples

None recorded yet.

## Original software

- [World of Warships](https://archive.org/details/WorldOfWarshipsEUVersion), Wargaming, Windows: packages of the European game, version 0.7.10
- [World of Warships, installer](https://archive.org/details/wows_20241007), Windows, small program that loads the game

Not checked that it has this format.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

**Header** (72 bytes)

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | number of vertex types (merged vertex buffers) |
| 4 | 4 | number of index types (merged index buffers) |
| 8 | 4 | number of vertex blocks |
| 12 | 4 | number of index blocks |
| 16 | 4 | number of collision models |
| 20 | 4 | number of armour models |
| 24 | 8 | position of the table of vertex blocks, 72 |
| 32 | 8 | position of the table of index blocks |
| 40 | 8 | position of the records of the merged vertex buffers |
| 48 | 8 | position of the records of the merged index buffers |
| 56 | 8 | position of the collision models |
| 64 | 8 | position of the armour models |

**Record in the two tables of blocks** (16 bytes)

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | number made from the name of the block |
| 4 | 2 | which merged buffer |
| 6 | 2 | number that belongs to the pairing with the other table |
| 8 | 4 | first element |
| 12 | 4 | number of elements |

**Record of a merged vertex buffer** (32 bytes)

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | position of the data, counted from this record |
| 8 | 8 | length of the name of the vertex type |
| 16 | 8 | position of the end of the data, counted from this record; the name of the type stands 8 bytes behind it |
| 24 | 4 | length of the data |
| 28 | 2 | bytes per corner point |
| 30 | 2 | two flags |

**Record of a merged index buffer** (16 bytes): position of the data counted from the record (8 bytes), length (4), 0 (2), bytes per index, 2 or 4 (2).

**Data.** Packed data begin with `ENCD` and the number of elements; after that comes a stream of the free library meshoptimizer. Without this mark the data are stored as they are.

**Corner point.** The layout depends on the vertex type, whose name is made of short codes such as `xyznuv`. A corner point takes 20 to 40 bytes and starts with three floating-point numbers for the position. The normal is packed into signed bytes (divided by 127). The texture coordinates are two half-precision numbers from which 0.5 is subtracted.

## Open questions and notes

- The description of the collision and armour sections is not complete.
- Part of the changes in the repository of wows-model-exporter (6 of 128) are marked as made with the help of an AI tool. Game Extractor, written separately, agrees on the header and the records.

## Sources

- Date: <https://en.wikipedia.org/wiki/World_of_Warships>
- [GEOMETRY.md](https://github.com/wows-tools/wows-model-exporter/blob/284fd8fdbb1b6b90dbaa3872ed47c2917a00446d/GEOMETRY.md)
- [source](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PKG_8_GEOMETRY.java)
