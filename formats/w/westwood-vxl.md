---
id: westwood-vxl
name: "Westwood voxel model (VXL)"
also_known_as: ["Voxel Animation", "Tiberian Sun voxel", "Red Alert 2 voxel"]
kinds: ["3D model or scene"]
extensions: ["vxl"]
mime_types: []
platforms: ["Windows"]
developers: ["Westwood Studios"]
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

# Westwood voxel model (VXL)

Vehicles and aircraft in Command & Conquer: Tiberian Sun and Red Alert 2. They are built from small cubes, so that the game can draw them from every direction.

## How to recognise it

The file begins with `Voxel Animation` and a zero byte.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| OpenRA | a new engine for the old games |
| XCC Utilities | tools for the files of these games |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OpenRA: the reader](https://github.com/OpenRA/OpenRA/blob/858393b16c9510b799ed183bdbea8d15aadd420f/OpenRA.Mods.Cnc/FileFormats/VxlReader.cs)
- [XCC: the structures](https://github.com/OlafvdSpek/xcc/blob/6f91bf8b00d3acabb1be765118a37c0cb74e85ec/misc/cc_structures.h)

## Samples

None recorded yet.

## Original software

- [Command & Conquer: Tiberian Sun, demo](https://archive.org/details/CommandConquerTiberianSunDemo), Westwood Studios, 1999, Windows, installer
- [Command & Conquer: Tiberian Sun with Firestorm](https://archive.org/details/official-cn-ctiberian-sun), Windows, the later free release
- [Command & Conquer: Tiberian Sun](https://archive.org/details/cnc-tiberiansun-nod-108), 1999, Windows, disc image. The files of the game are inside `INSTALL/TIBSUN.MIX`

## Related formats

- [Westwood voxel movement (HVA)](../w/westwood-hva.md): how the parts of a model move
- [Westwood SHP](../w/westwood-shp.md): the flat pictures of the same games

## Technical specification

Numbers are little-endian. The file has a header, a header for each part, the voxels, and a second block for each part.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 16 | `Voxel Animation`, zero byte |
| 16 | 4 | 1 |
| 20 | 4 | number of parts |
| 24 | 4 | number of parts again |
| 28 | 4 | size of the voxel data |
| 32 | 2 | not known |
| 34 | 768 | palette: 256 × red, green, blue |

The header of a part has 28 bytes: a name (16), the number of the part, 1, and 0. The voxel data follows the headers.

After the voxel data stands a block of 92 bytes for each part:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | where the list of column starts begins, counted from the start of the voxel data |
| 4 | 4 | where the list of column ends begins |
| 8 | 4 | where the columns begin |
| 12 | 4 | scale, a float |
| 16 | 48 | a matrix of 3 rows with 4 floats |
| 64 | 12 | smallest x, y, z, floats |
| 76 | 12 | largest x, y, z, floats |
| 88 | 3 | number of voxels in x, y and z, one byte each |
| 91 | 1 | table of normals: 2 for Tiberian Sun, 4 for Red Alert 2 |

The voxels stand in columns along z. There is a column for every pair of x and y, and x runs fastest. The two lists have a 32-bit number for each column, counted from the start of the columns. -1 means that the column is empty.

A column is a row of runs until the full height is reached:

| Bytes | Meaning |
|---|---|
| 1 | number of empty voxels to skip |
| 1 | number of voxels that follow, n |
| 2 × n | for each a colour from the palette and the number of a normal |
| 1 | n again |

## Open questions and notes

- The colours of the palette in the file aren't used by OpenRA, which skips them.

## Sources

- Date: <https://en.wikipedia.org/wiki/Command_%26_Conquer:_Tiberian_Sun>
- [OpenRA: the reader](https://github.com/OpenRA/OpenRA/blob/858393b16c9510b799ed183bdbea8d15aadd420f/OpenRA.Mods.Cnc/FileFormats/VxlReader.cs)
- [XCC: the structures](https://github.com/OlafvdSpek/xcc/blob/6f91bf8b00d3acabb1be765118a37c0cb74e85ec/misc/cc_structures.h)
