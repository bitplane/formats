---
id: autodesk-imx
name: "Autodesk IMX"
also_known_as: ["InfraWorks IMX"]
kinds: ["3D model or scene", "vector", "scientific or geospatial"]
extensions: ["imx"]
mime_types: []
platforms: []
developers: ["Autodesk"]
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
needs: ["date", "documentation", "samples", "second reader"]
---

# Autodesk IMX

IMX is an exchange file for three-dimensional models of buildings and other objects, made for Autodesk's Infrastructure Modeler; Autodesk InfraWorks imports it too. It is an SQLite database with a fixed set of tables.

## How to recognise it

- An SQLite database with the ending `.imx`. Several games use the same ending for quite different files.

## Versions and variants

- Autodesk's list says that InfraWorks imports all versions, "downward compatibility"; how many there are is not said.

## What opens it

| Program | What it does |
|---|---|
| Autodesk InfraWorks | imports it (commercial) |
| [FME](https://safe.com/) | only writes it (commercial) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FME's page on the format](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/imx/imx.htm).
- [Autodesk's list of the formats for InfraWorks](https://help.autodesk.com/cloudhelp/ENU/InfraWorks-Basics/files/GUID-3B510DC4-54DF-40BC-B997-480433562B53.htm).

## Samples

None recorded yet.

## Original software

- Autodesk Infrastructure Modeler, InfraWorks.

## Related formats

- [Spatial Data File (Autodesk MapGuide SDF)](../m/mapguide-sdf.md), another Autodesk file on top of SQLite.
- Other formats with this ending: [IMX video (Fable)](../f/fable-imx.md), [Simbiosis IMX](../s/simbiosis-imx.md), [Zoop IMX](../z/zoop-imx.md).

## Technical specification

The names and columns of the tables are not known. FME, whose writer is built on the library FDO, says this much:

- There is a table for each kind of object, for example buildings.
- For a 3D model, such a table holds only a simple shape with a height: a box or the outline on the ground.
- The model itself, its surfaces and its pictures lie in further tables for metadata, so that one model can be used many times.

A program that only knows SQLite can therefore read the outlines, but not the models.

## Open questions and notes

- What the letters IMX stand for was not found in a source.

## Sources

- Date: no source
- [FME's page on the format](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/imx/imx.htm)
- [Autodesk's list of the formats for InfraWorks](https://help.autodesk.com/cloudhelp/ENU/InfraWorks-Basics/files/GUID-3B510DC4-54DF-40BC-B997-480433562B53.htm)
