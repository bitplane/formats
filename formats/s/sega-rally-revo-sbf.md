---
id: sega-rally-revo-sbf
name: "SEGA Rally Revo data file and mesh (SBF)"
also_known_as: ["SBZ1"]
kinds: ["3D model or scene", "document, catalogue or container"]
extensions: ["sbf", "mesh"]
mime_types: []
platforms: ["Windows", "PlayStation 3"]
developers: ["Sega Racing Studio"]
first_released: "<=2007"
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

# SEGA Rally Revo data file and mesh (SBF)

Data files of the racing game SEGA Rally Revo. An SBF file is a list of typed blocks: models, materials, textures and others. The ending `.mesh` is not from the game; Game Extractor gives it to the model blocks when it takes a file apart.

## How to recognise it

A packed file begins with `SBZ1`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Game Extractor | takes SBF files apart and shows the meshes of the PC version |
| QuickBMS with the script `sega_rally_2007.bms` | unpacks SBF files and saves the data of each block |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description of the container, in Japanese, by a third party who writes tools for the game: [SBF_format.md](https://github.com/chmcl95/SEGA_Rally_REVO/blob/ec6d1857f8d3829df3ca21d55dd9e150d1f85e26/Document/SBF_format.md). The repository says that AI tools helped with it.
- [Script for QuickBMS](http://aluigi.org/bms/sega_rally_2007.bms) by Luigi Auriemma, for the container
- Game Extractor, reader for the meshes: [Viewer_SBF_SBZ1_MESH.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_SBF_SBZ1_MESH.java)

## Samples

None recorded yet.

## Original software

- [SEGA Rally Revo](https://archive.org/details/SEGA_Rally_Revo_CSF) (Sega, 2007, Windows): the files of the Steam version
- [SEGA Rally Revo, another copy](https://archive.org/details/sega-rally-revo_202607) (Windows)

## Related formats

None known.

## Technical specification

In files for the PC the low byte comes first, in files for the PlayStation 3 the high byte.

**Packed file:** `SBZ1`, the length after unpacking (4 bytes), a zlib stream.

**Container:** a head of 24 bytes with the version (3 or 4) at its start and the number of blocks at its end; then for each block a number made from its name and its position (4 bytes each); then the blocks.

**Block:** kind, number made from the name, size, a second kind, number of places that need a correction after loading, the list of these places, number of references to other blocks, the list of them, and the data.

| Kind | Contents |
|---|---|
| 1 | model |
| 2 | material |
| 3 | shader |
| 4 | texture, a description of 44 bytes followed by a file of the type [DDS](../d/directdraw-surface.md) |
| 5 | table of data |
| 6 | particles |
| 7 | a whole file of another format, for example [Granny 3D file (GR2)](../g/granny-gr2.md) |
| 11 | tree of the scene |
| 12 | object with a type |
| 13 | list of textures |

**Model:** its data begin with one record of 72 bytes for each part.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | bytes per corner point, for example 20, 44 or 48 |
| 4 | 16 | mostly 0 |
| 20 | 4 | number of corner points |
| 24 | 4 | 0 |
| 28 | 4 | number of indices |
| 32 | 12 | not known, mostly 0 |
| 44 | 4 | position of further data |
| 48 | 4 | position of the corner points |
| 52 | 4 | position of the indices |
| 56 | 16 | 0 |

The positions count from the first of these records. Therefore the position of the first further data, divided by 72, gives the number of parts. The indices have 2 bytes and form a triangle strip. A corner point begins with the position, 3 floating-point numbers; the rest is not known.

## Open questions and notes

- The description of the container leaves the inside of the models open, and Game Extractor doesn't know what the two lists before the data are for. The two fit together, though: the lists are the places to correct and the references.

## Sources

- Date: <https://en.wikipedia.org/wiki/Sega_Rally_Revo>
- [SBF_format.md](https://github.com/chmcl95/SEGA_Rally_REVO/blob/ec6d1857f8d3829df3ca21d55dd9e150d1f85e26/Document/SBF_format.md)
- [Viewer_SBF_SBZ1_MESH.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_SBF_SBZ1_MESH.java)
