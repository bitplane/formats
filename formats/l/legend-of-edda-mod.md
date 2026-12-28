---
id: legend-of-edda-mod
name: "Legend of Edda model (MOD)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["mod"]
mime_types: []
platforms: ["Windows"]
developers: ["EYAsoft"]
first_released: "<=2010"
date_basis: "sourced limit: the year of the game in South Korea"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# Legend of Edda model (MOD)

Models of the online game Legend of Edda. A file is a row of blocks for meshes, bones and materials.

## How to recognise it

The first four bytes are the number 2, low byte first. That alone is a weak sign; the first block kind, at offset 28, should be one of the three below.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Noesis | a plug-in reads the meshes, but it shows only their points: the drawing of the triangles is switched off |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-in for Noesis: [`fmt_LegendOfEdda_mod.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_LegendOfEdda_mod.py)

## Samples

None recorded yet.

## Original software

Not found. A [magazine disc of 2011](https://archive.org/details/GCGamesCampus9DragonsLegendOfEddaShotOnlineDownloaderOnly) on archive.org has only a small program that fetched the game, not the game. The maker's site eyasoft.com has no content now, and the web archive's list of it shows no program.

## Related formats

None known.

## Technical specification

Low byte first. Numbers are 4 bytes unless something else is said.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | 2 |
| 4 | 4 | number of bones |
| 8 | 4 | number of materials |
| 12 | 4 | number of meshes |
| 16 | 4, 4 | zero |
|  | 4 | number of blocks |

Every block begins with its kind and its size:

| Kind | Content |
|---|---|
| 0xF4000000 | mesh |
| 0xF5000000 | bone; the plug-in skips it |
| 0x000F0000 | material |

Material:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 156 | not known |
| 156 | 1152 | name of the texture |
| 1308 | 128 | name of the material |
| 1436 | 4, 4 | not known |

Mesh:

| Size | Meaning |
|---|---|
| 188 | not known |
| 4, 4 | not known |
| 128 | name |
| 4, 4 | number of corner points, number of texture coordinates; if the two differ, the same pair is read once more from the next 8 bytes |
| 4 | not known |
| 4 | count A |
| 4 | number of normals |
| 4 | not known, with a sign |
| 4 | number of groups of triangles |
| 4, 4 | not known |
| 12 each | positions, three floating-point numbers |
| 8 each | texture coordinates, two floating-point numbers |
| 12 | three floating-point numbers, not known |
| 4 × A | not known |
| variable | groups of triangles |
| 4, 4, 4 | count B, count C, one unknown number |
| 5 × B | not known: a byte and a number |
| 44 × C | not known |
| 12 each | normals |

Group of triangles:

| Size | Meaning |
|---|---|
| 4, 4 | not known |
| 4 | number of triangles |
| 4 | a second number of triangles, use not known |
| 4 | zero |
| 4 | count D |
| 4 | zero |
| 2 each | three indices for each triangle, counted from 0 |
| 8 × D | not known |

## Open questions and notes

- The normals have a count of their own, so they do not belong one by one to the corner points. How they are assigned is not known.
- A web search and a search of the repositories on GitHub in December 2026 found no other description or reader.

## Sources

- Date: <https://mmos.com/review/legend-of-edda>
- [`fmt_LegendOfEdda_mod.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_LegendOfEdda_mod.py)
