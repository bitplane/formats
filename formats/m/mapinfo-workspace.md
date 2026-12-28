---
id: mapinfo-workspace
name: "MapInfo Workspace"
also_known_as: ["MapInfo Professional workspace", "MapInfo Pro workspace", "MapXtreme workspace", "MWS"]
kinds: ["document, catalogue or container", "scientific or geospatial"]
extensions: ["wor", "mws"]
mime_types: []
platforms: ["Windows"]
developers: ["MapInfo", "Precisely"]
first_released: "<=2006"
date_basis: "sourced limit: a question of December 2006 about a command that saves `MAP.WOR`, with versions 7.0 and 8.5"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "versions"]
---

# MapInfo Workspace

A list of the tables, windows and settings that a user of MapInfo Pro had open. It doesn't hold the map data: it names the [tables](../m/mapinfo-tab.md), and says how each layer is drawn. It can also keep cosmetic objects, labels, thematic maps and page layouts.

There are two forms. A `.wor` file is text in the language MapBasic, which MapInfo runs when it opens the file. An `.mws` file is XML and comes from the product line MapXtreme. The guide for version 2021 says that the `.mws` form tells more about the data sources than the `.wor` form.

## How to recognise it

The [TrID definition](https://mark0.net/soft-trid-deflist-w.html), made from 7 files, has `!` at byte 0 and `orkspace` at byte 2, so the first word is `!Workspace` in some mixture of capitals. The next lines give `!Version` and `!Charset`.

## Versions and variants

| Ending | What it is |
|---|---|
| `.wor` | MapBasic text. By the guide it can depend on the version of MapInfo that wrote it |
| `.mws` | XML from MapXtreme. MapInfo Pro doesn't read everything in it, and group layers are lost when it is saved |

`MAPINFOPRO.WOR` holds the state at the end of the last session, and `STARTUP.WOR` is read at the start.

## What opens it

| Program | What it does |
|---|---|
| MapInfo Pro (Windows, closed) | reads and writes both forms. A viewer mode opens `.wor` files without editing |
| [MapInfo Project Importer for QGIS](https://github.com/alexanderde440-png/mapinfo-project-importer-qgis/tree/abdba1b5b651544b1eced7c10042a599cd7a9473) (open, Python) | reads `.wor`: finds the tables, keeps the order of the layers, and carries over pens, brushes, symbols, labels, centre and zoom. It doesn't build the page layouts |
| any text editor | shows both forms |

None of them was run for this page.

## Documentation

- [MapInfo Pro 2021 user guide](https://docs.precisely.com/docs/sftw/mapinfo-pro/v2021/en-us/pdf/mapinfo-pro-v2021-user-guide.pdf): what a workspace holds, the two forms, and the limits of `.mws`
- [workspace.py](https://github.com/alexanderde440-png/mapinfo-project-importer-qgis/blob/abdba1b5b651544b1eced7c10042a599cd7a9473/workspace.py): the parser of the QGIS plugin
- [Saving workspace](https://groups.google.com/g/mapinfo-l/c/ZJA0yxwSWH8): the question of 2006

## Samples

None recorded yet.

## Original software

- [MapInfo Project Importer for QGIS](https://github.com/alexanderde440-png/mapinfo-project-importer-qgis/tree/abdba1b5b651544b1eced7c10042a599cd7a9473)

## Related formats

- [MapInfo table](../m/mapinfo-tab.md): the tables that a workspace opens
- [MapInfo Interchange Format](../m/mapinfo-mif-mid.md): MapInfo's text form for map data
- [MapInfo geoset (GST)](../m/mapinfo-geoset.md): the list of layers of MapX
- [MiraMon map (MMM, MMZ, MMZX)](../m/miramon-map.md): the same idea in MiraMon

## Technical specification

No maker's description of the whole file was found. The table below is what the parser of the QGIS plugin looks for in a `.wor` file.

| Line | Meaning |
|---|---|
| `!Version n`, `!Charset name` | the version and the character set. The parser tries UTF-8 first, then the Russian code page 1251 |
| `Open Table "path" As name` | opens a table under a short name |
| `Map From name, name, ...` | a map window with its layers in order. The list can run over several lines, up to `Position (` |
| `CoordSys ...` | the coordinate system |
| `Center (x, y)`, `Zoom n Units "mi"` | the part of the map in view |
| `Distance Units "..." Area Units "..." XY Units "..."` | units of measure |
| `Layer n` | starts the settings of layer n, counted from 1 |
| `Display Graphic` or `Display Off` | how the layer is shown |
| `Global Pen (a, b, c) Brush (a, b, c) Symbol (a, b, c) Line (a, b, c) Font ("name", style, size, colour)` | one style for the whole layer. All numbers are whole, except the size |
| `Label Line type Position place Font (...) Pen (...)` | labels, followed by `With` and the column, and `Parallel`, `Auto`, `Overlap`, `Duplicates` with `On` or `Off`, `Offset` with a number and `Visibility` |
| `Set Map Layer n Editable` | the layer that can be changed |
| `Layout` | starts a page layout |

The build of the XML in `.mws` wasn't looked at.

## Open questions and notes

None recorded yet.

## Sources

- Date: [MapInfo-L, December 2006](https://groups.google.com/g/mapinfo-l/c/ZJA0yxwSWH8)
- [MapInfo Pro 2021 user guide](https://docs.precisely.com/docs/sftw/mapinfo-pro/v2021/en-us/pdf/mapinfo-pro-v2021-user-guide.pdf)
- [workspace.py](https://github.com/alexanderde440-png/mapinfo-project-importer-qgis/blob/abdba1b5b651544b1eced7c10042a599cd7a9473/workspace.py)
