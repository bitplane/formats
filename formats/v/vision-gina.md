---
id: vision-gina
name: "Vision* GINA interchange"
also_known_as: ["GINA", "GIA"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["gia"]
mime_types: []
platforms: []
developers: []
first_released: "<=1992"
date_basis: "sourced limit: news of Vision 2.0, probably the same program"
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

# Vision* GINA interchange

The text format with which the geographic information system Vision* exchanges its maps. Besides shapes it can carry networks, tables, labels and directions of flow.

## How to recognise it

Not known. It is text.

## Versions and variants

There are versions. PCI's library reads 2.6 and 2.7 only.

## What opens it

| Program | What it does |
|---|---|
| [PCI Geomatica / Catalyst](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/gdb3N296.html) | commercial program for satellite pictures; its library GDB reads shapes and attributes, without topology, labels and overrides |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Vision* GINA (GIA)](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/gdb3N296.html), PCI's page about its reader

## Samples

None recorded yet.

## Original software

- Vision*, a geographic information system. It is probably the Vision of GeoVision Systems in Denver, which announced version 2.0 in July 1992. That one could keep its maps in Oracle and Ingres databases

## Related formats

None recorded yet.

## Technical specification

The layout is not known. PCI's page names the parts:

- a definition of the projection
- a section `udb-primary` that defines tables
- features. Each has a class, a layer number, a network number, a type and attributes. The type is `p` for a polygon, `n` for a node, `l` for a line and `pt` for a point
- topology of polygons, connections in the network, indirect tables, labels, graphic overrides for single features, and directions of flow

## Open questions and notes

- Whether the Vision of GeoVision Systems is the same program as Vision* is not proven. Its news does not name GINA

## Sources

- Date: [Computerworld, 13 July 1992](https://archive.org/details/sim_computerworld_1992-07-13_26_28), news of Vision 2.0, as a limit for the program
- [Vision* GINA (GIA)](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/gdb3N296.html)
