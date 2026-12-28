---
id: pamap-gis-map
name: "PAMAP GIS map"
also_known_as: ["GDA"]
kinds: ["raster", "vector"]
extensions: ["hdr", "rfl", "vfl", "dfl"]
mime_types: []
platforms: ["IBM PC", "VAX"]
developers: ["PAMAP Graphics"]
first_released: "<=1989"
date_basis: "sourced limit: a comparison of such systems from 1989"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "specification"]
---

# PAMAP GIS map

Maps of the geographic information system PAMAP GIS. A map is a set of files in one folder.

## How to recognise it

Four files with one name and the endings `.hdr`, `.rfl`, `.vfl` and `.dfl`. The ending `.hdr` alone proves nothing; many image formats use it for their headers.

## Versions and variants

In 1989 PAMAP ran on the IBM PC and on computers by DEC (VAX), Data General and Intergraph.

## What opens it

| Program | What it does |
|---|---|
| Catalyst and other PCI Geomatics programs | read and write it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PCI Geomatics: PAMAP (GDA)](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/gdb3N258.html)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

The layout of the bytes wasn't found. PCI Geomatics describes the parts:

| Ending | Contents |
|---|---|
| `.hdr` | map position, colour tables and lookup tables |
| `.rfl` | raster layers |
| `.vfl` | lines and areas |
| `.dfl` | attributes |

There may also be `.rpt` and `.key` files. Raster layers of one map may have different cell sizes.

## Open questions and notes

- PAMAP Graphics Ltd. was in Victoria, British Columbia. In Montana the state's forestry division used the program.

## Sources

- Date: [A comparison of geographic information systems, 1989](https://archive.org/details/micro_IA40243223_1285), which gives the price of PAMAP as 5,000 to 45,000 US dollars
- [PCI Geomatics: PAMAP (GDA)](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/gdb3N258.html)
- [Report of GIS technology, Montana, 1996](https://archive.org/details/reportofgistechn00gist): who used it
