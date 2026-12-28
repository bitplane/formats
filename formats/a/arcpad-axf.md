---
id: arcpad-axf
name: "ArcPad AXF"
also_known_as: ["ArcPad Exchange Format"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["axf"]
mime_types: []
platforms: []
developers: ["Esri"]
first_released: "2007"
date_basis: "sourced: Esri says that ArcPad 7.1 of December 2007 brought the new format"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples", "second reader"]
---

# ArcPad AXF

The own format of ArcPad, Esri's program for maps on handheld computers. One file holds the maps, their tables, forms, scripts and icons. It is a small database.

## How to recognise it

- The file is a database of Microsoft SQL Server Compact Edition. Other programs use such files too

## Versions and variants

None known. ArcPad 7.1 (December 2007) was the first version with this format.

## What opens it

| Program | What it does |
|---|---|
| [FME](https://docs.safe.com/fme/2019.1/html/FME_Desktop_Documentation/FME_ReadersWriters/arcpadaxf/arcpadaxf.htm) | commercial converter, reads the maps and tables |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FME's page on the format](https://docs.safe.com/fme/2019.1/html/FME_Desktop_Documentation/FME_ReadersWriters/arcpadaxf/arcpadaxf.htm)
- [Neuheiten in ArcGIS 9.3](https://archive.org/details/manualzilla-id-6789655) (in German), Esri, July 2008: says since when the format exists, and that an extension for ArcGIS Desktop moves data in and out of it

## Samples

None recorded yet.

## Original software

ArcPad.

## Related formats

- [Shapefile](../s/shapefile.md), also by Esri
- [ArcPad graphics layer](../a/arcpad-graphics-layer.md), drawings of the same program.

## Technical specification

A database of Microsoft SQL Server Compact Edition (FME uses version 3.0 to read it). All text is Unicode. It holds:

| Part | |
|---|---|
| Feature tables | shapes, attributes and coordinate system |
| Feature layers | how a feature table is shown: symbols, forms, name, folder, icon. One table can have several layers |
| Data tables | tables without shapes |
| Files | scripts and other files that belong to the map |
| Properties | such as the date the file was made |

It can also hold indexes, rules for values and links between tables.

The names of the tables and the way the shapes are stored aren't known here.

## Open questions and notes

None.

## Sources

- Date: [Neuheiten in ArcGIS 9.3](https://archive.org/details/manualzilla-id-6789655)
- [FME's page on the format](https://docs.safe.com/fme/2019.1/html/FME_Desktop_Documentation/FME_ReadersWriters/arcpadaxf/arcpadaxf.htm)
