---
id: bohemia-p3d-model
name: "Bohemia Interactive model (P3D)"
also_known_as: ["MLOD", "ODOL", "P3DM", "Arma model"]
kinds: ["3D model or scene"]
extensions: ["p3d"]
mime_types: []
platforms: ["Windows"]
developers: ["Bohemia Interactive"]
first_released: "<=2009"
date_basis: "sourced limit: the year of Arma 2, for which one of the readers was made"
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

# Bohemia Interactive model (P3D)

The models of the Arma games and DayZ by Bohemia Interactive. There are two forms with one ending. The source form, `MLOD`, is for editing. For the games it is turned into the packed form `ODOL`. A file holds several versions of the model: fine and coarse ones for near and far, and hidden ones for collisions, shadows, the view from inside and so on.

## How to recognise it

The first four bytes are `MLOD` or `ODOL`. In the source form each version of the model then begins with `P3DM`, or with `SP3X` in older files.

## Versions and variants

| Mark | Form |
|---|---|
| `MLOD` with `P3DM` | source form, described here |
| `MLOD` with `SP3X` | older source form with fixed lengths for names |
| `ODOL` | packed form for the game, in many versions; not described here |

## What opens it

| Program | What it does |
|---|---|
| Arma Toolbox | add-on for Blender, reads and writes the source form |
| pyarma | library for Python, reads both forms |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Arma Toolbox: [MDLImporter.py](https://github.com/AlwarrenSidh/ArmAToolbox/blob/016c9b8f30f8a9da3fb53b2afb2b28cbff7c057e/ArmaToolbox/MDLImporter.py)
- pyarma: [mlod.py](https://github.com/yuvalino/pyarma/blob/d76a0e0c2637ac5e530873f68bc10e190caf6aa6/src/pyarma/core/p3d/mlod.py)

## Samples

None recorded yet.

## Original software

- [Operation Flashpoint: Cold War Crisis, demo](https://archive.org/details/opflashdemo), Bohemia Interactive, 2001, for Windows. Whether it already used this format was not checked
- [ArmA: Combat Operations, demo](https://archive.org/details/ArmADemoUS), 2007, for Windows
- [ArmA](https://archive.org/details/arm-a), February 2007, with the archives of the game in `Arma/Addons`

None of them was opened for this page.

## Related formats

- [ArmA PAA](../a/arma-paa.md) is the texture format of the same games.

## Technical specification

**Source form.** Numbers take 4 bytes with the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `MLOD` |
| 4 | 4 | version, 257 |
| 8 | 4 | number of models in the file |

**Each model**

| Size | Meaning |
|---|---|
| 4 | `P3DM` |
| 4 | 1C hex |
| 4 | 100 hex |
| 4 | number of points |
| 4 | number of normals |
| 4 | number of faces |
| 4 | bits |
| 16 each | points: x, y, z in floating point, and 4 bytes of bits |
| 12 each | normals |
| … | faces |
| 4 | `TAGG` |
| … | tagged blocks |
| 4 | resolution, floating point |

**A face** has the number of its corners, 3 or 4, and always four corners of 16 bytes: number of the point, number of the normal (both from 0), and two floating-point numbers for the place in the texture. Then 4 bytes of bits and two texts that end in a zero byte: the texture and the material. In `SP3X` files the texture comes first in 32 bytes and there is no material.

**A tagged block** has 1 byte (active or not), a name that ends in a zero byte, a length and the data. In `SP3X` files the byte is missing and the name takes 64 bytes.

| Name | Data |
|---|---|
| `#EndOfFile#` | end of the list |
| `#SharpEdges#` | pairs of point numbers |
| `#Property#` | name and value, 64 bytes each |
| `#UVSet#` | a number, then two floating-point numbers for each corner of each face |
| `#Mass#` | one floating-point number for each point |
| any other name | a selection: 1 byte per point and 1 byte per face |

In a selection 0 means not chosen and 1 means fully chosen; other values stand for parts of it. A selection whose name begins with `proxy:` marks a place where another model is to be put; the name of that model follows.

**The resolution** says what the model is for. Small numbers are levels of detail. Large ones have fixed meanings:

| Value | Use |
|---|---|
| 1000, 1100, 1200 | view of the gunner, pilot, passengers |
| 10000, 11000 | shadows |
| 1 × 10¹³ | geometry for collisions |
| 1 × 10¹⁵ | places to remember |
| 2 × 10¹⁵ | contact with the ground |
| 3 × 10¹⁵ | roadway |
| 4 × 10¹⁵ | paths |
| 5 × 10¹⁵ | points that take damage |
| 6 × 10¹⁵ | geometry for the view |
| 7 × 10¹⁵ | geometry for shots |

The y axis points up; Arma Toolbox swaps y and z for Blender.

## Open questions and notes

- The maker's wiki has pages on both forms. It refuses automatic visitors and was not opened for this page.
- pyarma turns the normals of the source form around when it reads them.
- Arma Toolbox accepts version 257 with `P3DM` only.
- When the format was first used was not checked. The year is only a limit.

## Sources

- Date: <https://en.wikipedia.org/wiki/ARMA_2>
- [MDLImporter.py](https://github.com/AlwarrenSidh/ArmAToolbox/blob/016c9b8f30f8a9da3fb53b2afb2b28cbff7c057e/ArmaToolbox/MDLImporter.py)
- [mlod.py](https://github.com/yuvalino/pyarma/blob/d76a0e0c2637ac5e530873f68bc10e190caf6aa6/src/pyarma/core/p3d/mlod.py)
