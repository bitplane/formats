---
id: dual-lens-mapper
name: "Dual Lens Mapper (Automation and Robotics)"
also_known_as: ["MCR", "MCT", "MCE"]
kinds: ["scientific or geospatial"]
extensions: ["mcr", "mct", "mce"]
mime_types: []
platforms: []
developers: ["Automation and Robotics"]
first_released: "<=2011"
date_basis: "sourced limit: Gwyddion's news list, which says when the reader was added"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software", "documentation"]
---

# Dual Lens Mapper (Automation and Robotics)

Maps of spectacle lenses, measured by the Dual Lens Mapper of Automation and Robotics. A map is a text table with the power, axis, shape and curvature of the lens at each point of a grid.

## How to recognise it

The file is text with tabs. The first line is `File version:`, a tab and `0`. A later line starts with `Nbs Points (x,y):`. The extensions are `.mcr`, `.mct` and `.mce`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [robotics.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/robotics.c), Gwyddion's reader, in a copy of its source on GitHub

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for the name of the instrument, one web search was made, and the [maker's site](https://www.ar.be/en/) was looked at. It offers no program.

## Related formats

None known.

## Technical specification

From Gwyddion's source. No second reader was found.

The header has about 14 lines. The second line holds a comment. The line `Nbs Points (x,y):` gives the numbers of points across and down, and the line after it gives the size in x and y in millimetres. Two more lines follow, and then the table: one line for each point, row after row, with these columns:

| Columns | Contents |
|---|---|
| `PosX`, `PosY` | place of the point in millimetres |
| `Dpt`, `Sph`, `Cyl`, `Axis` | optical values of the lens |
| `Valid` | 0 if there is no measurement at this point |
| `NormX`, `NormY`, `NormZ` | direction of the surface |
| `PosZ` | height |
| `MinCurvX`, `MinCurvY`, `MinCurvZ` | direction of the smallest curvature |

At least the first seven columns must be there. Each column can be shown as a picture.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Gwyddion's news list](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/NEWS), version 2.25 (2011). The [maker's history](https://www.ar.be/en/our-company-1/history.html) says that the instrument came out in 2008
- [Gwyddion's list of formats](https://gwyddion.net/documentation/user-guide-en/file-formats.html)
- [robotics.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/robotics.c)
