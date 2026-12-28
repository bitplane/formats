---
id: westwood-hva
name: "Westwood voxel movement (HVA)"
also_known_as: ["hierarchical voxel animation", "voxel animation control data"]
kinds: ["animation"]
extensions: ["hva"]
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

# Westwood voxel movement (HVA)

Says where the parts of a voxel model stand in each step of a movement. It belongs to a VXL file.

## How to recognise it

There is no fixed mark. The size gives a check: 24 bytes, and for each part 16 bytes plus 48 bytes for every step.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| OpenRA | a new engine for the old games |
| XCC Utilities | can turn the file into a table and back |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OpenRA: the reader](https://github.com/OpenRA/OpenRA/blob/858393b16c9510b799ed183bdbea8d15aadd420f/OpenRA.Mods.Cnc/FileFormats/HvaReader.cs)
- [XCC: the reader and writer](https://github.com/OlafvdSpek/xcc/blob/6f91bf8b00d3acabb1be765118a37c0cb74e85ec/misc/hva_file.cpp)
- [XCC: the order of the matrices](https://github.com/OlafvdSpek/xcc/blob/6f91bf8b00d3acabb1be765118a37c0cb74e85ec/misc/hva_file.h)

## Samples

None recorded yet.

## Original software

- [Command & Conquer: Tiberian Sun, demo](https://archive.org/details/CommandConquerTiberianSunDemo), Westwood Studios, 1999, Windows, installer
- [Command & Conquer: Tiberian Sun with Firestorm](https://archive.org/details/official-cn-ctiberian-sun), Windows, the later free release
- [Command & Conquer: Tiberian Sun](https://archive.org/details/cnc-tiberiansun-nod-108), 1999, Windows, disc image. The files of the game are inside `INSTALL/TIBSUN.MIX`

## Related formats

- [Westwood voxel model (VXL)](../w/westwood-vxl.md): the model that is moved

## Technical specification

Numbers are little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 16 | a text. The programs don't check it; XCC writes `NONE`. |
| 16 | 4 | number of steps |
| 20 | 4 | number of parts |

Then come the names of the parts, 16 bytes each, and the matrices. A matrix has 3 rows of 4 floats. The fourth number of each row is the shift.

## Open questions and notes

- The readers disagree on the order of the matrices. OpenRA takes all parts of the first step, then all parts of the second. XCC takes all steps of the first part, then those of the second. For a model with one part both are the same.

## Sources

- Date: <https://en.wikipedia.org/wiki/Command_%26_Conquer:_Tiberian_Sun>
- [OpenRA: the reader](https://github.com/OpenRA/OpenRA/blob/858393b16c9510b799ed183bdbea8d15aadd420f/OpenRA.Mods.Cnc/FileFormats/HvaReader.cs)
- [XCC: the reader and writer](https://github.com/OlafvdSpek/xcc/blob/6f91bf8b00d3acabb1be765118a37c0cb74e85ec/misc/hva_file.cpp)
- [XCC: the order of the matrices](https://github.com/OlafvdSpek/xcc/blob/6f91bf8b00d3acabb1be765118a37c0cb74e85ec/misc/hva_file.h)
