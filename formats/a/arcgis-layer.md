---
id: arcgis-layer
name: "ArcGIS layer file (LYR, LYRX)"
also_known_as: ["Layer package", "LPK", "LPKX"]
kinds: ["scientific or geospatial"]
extensions: ["lyr", "lyrx", "lpk", "lpkx"]
mime_types: []
platforms: ["Windows"]
developers: ["Esri"]
first_released: ">=1999"
date_basis: "sourced limit: [ArcGIS on Wikipedia](https://en.wikipedia.org/wiki/ArcGIS), release of ArcGIS 8.0; the first release that saved layer files was not checked, 27 December 1999"
registry_ids:
  just_solve: "http://fileformats.archiveteam.org/wiki/ArcGIS_Layer"
  pronom: ["fmt/2049"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["second reader", "date"]
---

# ArcGIS layer file (LYR, LYRX)

One layer of a map from ArcGIS, saved by itself: which data it shows, and with which colours, symbols, labels and scale limits. The data is not in the file. A layer package (`.lpk`, `.lpkx`) holds both.

## How to recognise it

| Ending | Start of the file |
|---|---|
| `.lyr` | OLE compound file, `D0 CF 11 E0 A1 B1 1A E1`; TrID finds the word "Layer" in 16-bit letters at 1664 |
| `.lyrx` | JSON text, `{`, with the word `CIMLayerDocument` |
| `.lpk`, `.lpkx` | ZIP, `PK` |

## Versions and variants

| Ending | Program |
|---|---|
| `.lyr`, `.lpk` | ArcGIS Desktop (ArcMap) |
| `.lyrx`, `.lpkx` | ArcGIS Pro |

ArcGIS Pro has a file for a whole map too, `.mapx`. It is JSON of the same model, with `CIMMapDocument` at the top.

## What opens it

| Program | What it does |
|---|---|
| ArcMap (Windows, closed) | the original program for `.lyr` and `.lpk` |
| ArcGIS Pro (Windows, closed) | the original program for `.lyrx` and `.lpkx` |
| SLYR, community edition | reads `.lyr` files of vector layers and gives them to QGIS; the full version reads the other kinds and `.lyrx` |

## Documentation

- [Cartographic Information Model](https://github.com/Esri/cim-spec/blob/df5f40b3dcd9f7f7aac2b5e3273ac17e4da509c8/README.md), Esri: the open description of the JSON files
- [ArcGIS Layer](http://fileformats.archiveteam.org/wiki/ArcGIS_Layer) on the file formats wiki
- [Saving layers and layer packages](https://desktop.arcgis.com/en/arcmap/latest/map/working-with-layers/saving-layers-and-layer-packages.htm), Esri
- [SLYR](https://github.com/north-road/slyr/blob/896136f195ef8d7ebe7e78c2e5bfd4e7d91c2149/README.md) by North Road
- [TrID, list of file types](https://mark0.net/soft-trid-deflist.html)

## Samples

- The [file formats wiki](http://fileformats.archiveteam.org/wiki/ArcGIS_Layer) links to samples of `.lyr` and `.lyrx`
- [ArcView 9.3](https://archive.org/details/arcview93), 2008: 53 `.lyr` files in the folders `world_elevation` and `world_images` of the disc `Elev_Image_2008.ISO` (not opened)

## Original software

- [ArcGIS Desktop 10, education edition](https://archive.org/details/ArcGIS_Desktop_Education_Edition_121230_ERSI_10_2010), Esri, 2010, for Windows
- [ArcView 9.3](https://archive.org/details/arcview93), Esri, 2008, for Windows; the item says that the program has to be activated

None of them was opened for this page.

## Related formats

- [ArcGIS map document (MXD, SXD, 3DD)](../a/arcgis-map-document.md): the whole map
- [ArcGIS style (STYLE, STYLX)](../a/arcgis-style.md): colours and symbols without a layer
- [PrintCADD 3-D drawing](../p/printcadd-3-d.md) uses `.lyr` for something else

## Technical specification

`.lyrx` is JSON. The top object is a `CIMLayerDocument`: a list of names of layers and the definitions of these layers. The Cartographic Information Model names every object and field.

Esri has not published the layout of `.lyr`.

## Open questions and notes

None recorded yet.

## Sources

- [Cartographic Information Model](https://github.com/Esri/cim-spec/blob/df5f40b3dcd9f7f7aac2b5e3273ac17e4da509c8/README.md)
- [ArcGIS Layer](http://fileformats.archiveteam.org/wiki/ArcGIS_Layer)
- [Saving layers and layer packages](https://desktop.arcgis.com/en/arcmap/latest/map/working-with-layers/saving-layers-and-layer-packages.htm)
- [SLYR](https://github.com/north-road/slyr/blob/896136f195ef8d7ebe7e78c2e5bfd4e7d91c2149/README.md)
- [TrID, list of file types](https://mark0.net/soft-trid-deflist.html)
