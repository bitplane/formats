---
id: geosoft-plot
name: "Geosoft plot file"
also_known_as: ["Geosoft Neutral Plot File", "Geosoft Plot Meta File"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["plt", "att"]
mime_types: []
platforms: []
developers: ["Geosoft"]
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
needs: ["date", "documentation", "samples"]
---

# Geosoft plot file

A plotter file of Geosoft's programs. It holds a finished map sheet with lines, areas, symbols and texts, measured in millimetres on the paper.

## How to recognise it

Not known. The ending `.plt` is used by many other plotter files. A Geosoft plot often comes with a second file that ends in `.att`.

## Versions and variants

The specification had several releases; PCI's library reads all of them up to 2.1. Old files have only pen numbers and moves with the pen down, without colours and attributes.

## What opens it

| Program | What it does |
|---|---|
| [PCI Geomatica / Catalyst](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/gdb3N267.html) | commercial program for satellite pictures; its library GDB reads and writes the files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PLT (Geosoft Plot file)](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/gdb3N267.html), PCI's page about its reader and writer
- [Summary of files](https://help.seequent.com/Oasismontaj/2023.2/Content/ss/om_reference/common_reference/intro_to_om/summary_of_oasis_montaj_and_geosoft_files.htm) used by Oasis montaj, with one line each on the plot file and its attribute file

## Samples

None recorded yet.

## Original software

- Oasis montaj, whose help is published by Seequent, lists the files. In which program they began is not known.

## Related formats

None recorded yet.

## Technical specification

The byte layout is not known; PCI's page names a format specification by Geosoft that was not found.

- `.plt` is a binary file with the base map and the layers
- `.att` is a binary file with the attributes of the graphic elements
- There are lines, polylines, polygons, circles, arcs, symbols, symbols along lines ("polysymbols") and texts
- Coordinates are millimetres on the paper. The file can give a scale. If it gives none, 1:1000 is meant, so that a millimetre on paper is a metre on the ground

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [PLT (Geosoft Plot file)](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/gdb3N267.html)
- [Summary of files](https://help.seequent.com/Oasismontaj/2023.2/Content/ss/om_reference/common_reference/intro_to_om/summary_of_oasis_montaj_and_geosoft_files.htm)
