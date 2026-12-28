---
id: mapinfo-geoset
name: "MapInfo geoset (GST)"
also_known_as: ["GeoSet", "MapX geoset"]
kinds: ["scientific or geospatial"]
extensions: ["gst"]
mime_types: []
platforms: ["Windows"]
developers: ["MapInfo"]
first_released: "<=2010"
date_basis: "sourced limit: a discussion of September 2010 on [MapInfo-L](https://groups.google.com/g/mapinfo-l/c/42MQpWIRK5o)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "documentation", "reverse engineering"]
---

# MapInfo geoset (GST)

A list of map layers for MapX, MapInfo's control for showing maps inside other programs. It holds no map data. It names the [tables of MapInfo](../m/mapinfo-tab.md) to load and says how to show them, with labels or without, and whether they can be changed.

## How to recognise it

Extension `.gst`. The file is text and looks much like a [MapInfo workspace](../m/mapinfo-workspace.md). The first line isn't known.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| MapX (Windows, closed; out of support) | loads geosets |
| MapX Geoset utility, Geoset Manager (come with MapX) | make a geoset from tables or from a workspace, and open it again |

## Documentation

- [MapInfo-L: "Converting Shape files into Mapinfo .GST format"](https://groups.google.com/g/mapinfo-l/c/42MQpWIRK5o), a discussion of September 2010: what is in the file and what isn't
- [MapInfo-L: "MapX Issue"](https://groups.google.com/g/mapinfo-l/c/jGOr3oBdyMc), a discussion of February 2023

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [MapInfo Workspace](../m/mapinfo-workspace.md): the same for MapInfo itself
- [MapInfo table](../m/mapinfo-tab.md): the tables that a geoset names

## Technical specification

Not known beyond the description above. As the file is text, a sample would show most of it.

## Open questions and notes

None recorded yet.

## Sources

- [MapInfo-L: "Converting Shape files into Mapinfo .GST format"](https://groups.google.com/g/mapinfo-l/c/42MQpWIRK5o)
- [MapInfo-L: "MapX Issue"](https://groups.google.com/g/mapinfo-l/c/jGOr3oBdyMc)
