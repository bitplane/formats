---
id: spans-vector
name: "SPANS vector files"
also_known_as: ["SPANS Vector Archive", "SPANS ASCII Vectors"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["veh", "vec", "tba", "top", "vtx", "tbb"]
mime_types: []
platforms: []
developers: []
first_released: "unknown"
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "developer", "documentation", "samples"]
---

# SPANS vector files

The vector maps of SPANS, a program for working with maps. There are two sets of files: a text form for exchange, and the binary form that the program works with.

## How to recognise it

Not known. The text form always has two files with the same name, one ending in `.vec` and one in `.veh`.

## Versions and variants

- **Archive** (text): `.veh`, `.vec` and, if there are attributes, `.tba`
- **Internal** (binary): `.top`, `.vtx` and `.tbb`

SPANS also has a raster map with the ending `.map`, stored as a quadtree. That is another format.

## What opens it

| Program | What it does |
|---|---|
| [PCI Geomatica / Catalyst](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/gdb3N283.html) | commercial program for satellite pictures; its library GDB reads both forms and writes the archive |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [SPANS vector archive (VEH)](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/gdb3N283.html), PCI's page about the text form
- [SPANS binary format (TBB/VTX)](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/gdb3N279.html), PCI's page about the binary form

## Samples

None recorded yet.

## Original software

- SPANS

## Related formats

None recorded yet.

## Technical specification

Only the task of each file is known, not the layout.

| File | What it holds |
|---|---|
| `.veh` | header of the archive, describes what is in the `.vec` file |
| `.vec` | the data. Sections named ARCS hold loose lines without topology; the word AREAS marks areas that are written as whole polygons |
| `.tba` | records with the attributes |
| `.top` | topology: how nodes, arcs and areas hang together |
| `.vtx` | the points of the lines |
| `.tbb` | points or a table of attributes |

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [SPANS vector archive (VEH)](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/gdb3N283.html)
- [SPANS binary format (TBB/VTX)](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/gdb3N279.html)
