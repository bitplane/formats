---
id: qgis-project
name: "QGIS project (QGS, QGZ)"
also_known_as: ["QGIS project file", "QGIS layer definition", "QGIS style", "QML", "QLR", "QPT", "QMD"]
kinds: ["scientific or geospatial", "document, catalogue or container"]
extensions: ["qgs", "qgz", "qgd", "qlr", "qml", "qpt", "qmd"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["Gary Sherman", "QGIS project"]
first_released: ">=2002"
date_basis: "sourced limit: [QGIS on Wikipedia](https://en.wikipedia.org/wiki/QGIS), first public release of the program, July 2002"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["versions"]
---

# QGIS project (QGS, QGZ)

The project of QGIS, a free map program. It keeps the list of layers, their symbols and labels, the map projection and the print layouts. The map data stays in other files or on servers.

## How to recognise it

| Ending | Start of the file |
|---|---|
| `.qgs` | XML with a `qgis` root |
| `.qgz` | ZIP (`PK 03 04`) with a `.qgs` and a `.qgd` inside |
| `.qlr` | `<!DOCTYPE qgis-layer-definition>` |
| `.qml`, `.qmd` | `<!DOCTYPE qgis PUBLIC 'http://mrcc.com/qgis.dtd' 'SYSTEM'>` |
| `.qpt` of QGIS 2 | `<Composer` |

## Versions and variants

| Ending | Content |
|---|---|
| `.qgs` | the project as XML |
| `.qgz` | the same, zipped, with a small SQLite database (`.qgd`) for data that belongs to the project. New in QGIS 3.0 (February 2018), and now the default |
| `.qgs~` | backup of the last version |
| `.qlr` | definition of one or more layers, with the path to their data |
| `.qml` | style of a layer |
| `.qpt` | template of a print layout |
| `.qmd` | data about a layer |

The attribute `version` of the root gives the release of QGIS.

## What opens it

| Program | What it does |
|---|---|
| QGIS (Windows, macOS, Linux, free) | the original program, reads and writes all of them |

## Documentation

- [QGIS file formats](https://docs.qgis.org/3.40/en/docs/user_manual/appendices/qgis_file_formats.html), manual of QGIS 3.40
- [Working with project files](https://docs.qgis.org/3.40/en/docs/user_manual/introduction/project_files.html), manual of QGIS 3.40
- [What is new in QGIS 3.0](https://www.qgis.org/project/visual-changelogs/visualchangelog30/)
- [TrID, list of file types](https://mark0.net/soft-trid-deflist-q.html), for the starts of the files

## Samples

None recorded yet.

## Original software

- [QGIS](https://www.qgis.org/)

## Related formats

- [ArcGIS map document (MXD, SXD, 3DD)](../a/arcgis-map-document.md): the same idea in ArcGIS
- [ArcGIS style (STYLE, STYLX)](../a/arcgis-style.md): can be turned into QGIS styles

## Technical specification

The manual shows the outline of the XML. The main parts are the coordinate system, the tree of layers, the map canvas and one `maplayer` for each layer with its symbols.

## Open questions and notes

- A list of endings has `.qlv` as "QGIS layerVersion Save". The manual does not have it; it may be a slip for `.qlr`.

## Sources

- [QGIS file formats](https://docs.qgis.org/3.40/en/docs/user_manual/appendices/qgis_file_formats.html)
- [Working with project files](https://docs.qgis.org/3.40/en/docs/user_manual/introduction/project_files.html)
- [What is new in QGIS 3.0](https://www.qgis.org/project/visual-changelogs/visualchangelog30/)
- [TrID, list of file types](https://mark0.net/soft-trid-deflist-q.html)
