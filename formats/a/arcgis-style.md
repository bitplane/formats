---
id: arcgis-style
name: "ArcGIS style (STYLE, STYLX)"
also_known_as: ["ArcMap style", "Style Manager file"]
kinds: ["scientific or geospatial", "vector"]
extensions: ["style", "stylx"]
mime_types: []
platforms: ["Windows"]
developers: ["Esri"]
first_released: ">=1999"
date_basis: "sourced limit: [ArcGIS on Wikipedia](https://en.wikipedia.org/wiki/ArcGIS), release of ArcGIS 8.0; the first release with styles was not checked, 27 December 1999"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "specification", "date"]
---

# ArcGIS style (STYLE, STYLX)

A collection of map symbols, colours, line patterns, north arrows and similar parts for ArcGIS. A `.style` file is really a database of Microsoft Access.

## How to recognise it

A `.style` file opens as an Access database. The ending alone does not decide: other programs use `.style` too, such as [Flatland 3DML](../f/flatland-3dml.md).

## Versions and variants

| Ending | Program |
|---|---|
| `.style` | ArcMap |
| `.stylx` | ArcGIS Pro, which turns a `.style` into this kind when it is imported |

## What opens it

| Program | What it does |
|---|---|
| ArcMap (Windows, closed) | the original program for `.style` |
| ArcGIS Pro (Windows, closed) | uses `.stylx`, imports `.style` |
| SLYR, community edition | turns `.style` files into styles of QGIS; the full version also reads `.stylx` |

## Documentation

- [What are symbols and styles?](https://desktop.arcgis.com/en/arcmap/latest/map/styles-and-symbols/what-are-symbols-and-styles-.htm), Esri
- [Supported data types and items](https://pro.arcgis.com/en/pro-app/latest/help/projects/supported-data-types-and-items.htm), Esri
- [SLYR](https://github.com/north-road/slyr/blob/896136f195ef8d7ebe7e78c2e5bfd4e7d91c2149/README.md) by North Road: how the database is read

## Samples

None recorded yet.

## Original software

- [ArcGIS Desktop 10, education edition](https://archive.org/details/ArcGIS_Desktop_Education_Edition_121230_ERSI_10_2010), Esri, 2010, for Windows
- [ArcView 9.3](https://archive.org/details/arcview93), Esri, 2008, for Windows; the item says that the program has to be activated

None of them was opened for this page.

## Related formats

- [ArcGIS layer file (LYR, LYRX)](../a/arcgis-layer.md): a layer with its symbols
- [QGIS project (QGS, QGZ)](../q/qgis-project.md): QGIS has files for styles as well

## Technical specification

The database has the symbols as blocks of binary data. SLYR takes them out with mdbtools and then decodes the blocks. Its scripts `style_dump.py` and `bin_dump.py` show the content.

## Open questions and notes

None recorded yet.

## Sources

- [What are symbols and styles?](https://desktop.arcgis.com/en/arcmap/latest/map/styles-and-symbols/what-are-symbols-and-styles-.htm)
- [Supported data types and items](https://pro.arcgis.com/en/pro-app/latest/help/projects/supported-data-types-and-items.htm)
- [SLYR](https://github.com/north-road/slyr/blob/896136f195ef8d7ebe7e78c2e5bfd4e7d91c2149/README.md)
