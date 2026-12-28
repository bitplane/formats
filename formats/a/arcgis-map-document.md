---
id: arcgis-map-document
name: "ArcGIS map document (MXD, SXD, 3DD)"
also_known_as: ["ArcMap document", "ArcScene document", "ArcGlobe document", "ArcMap template"]
kinds: ["scientific or geospatial", "document, catalogue or container"]
extensions: ["mxd", "mxt", "sxd", "3dd"]
mime_types: []
platforms: ["Windows"]
developers: ["Esri"]
first_released: "1999"
date_basis: "sourced: [ArcGIS on Wikipedia](https://en.wikipedia.org/wiki/ArcGIS), release of ArcGIS 8.0, the first with ArcMap, 27 December 1999"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["specification", "versions"]
---

# ArcGIS map document (MXD, SXD, 3DD)

A map made with ArcMap, the map program of ArcGIS Desktop. It keeps the layers, their colours and symbols, and the page layout. The geographic data stays in other files: the document only says where they are. ArcScene (`.sxd`) and ArcGlobe (`.3dd`) are the sister programs for 3D views and use documents of the same family.

## How to recognise it

The files are OLE compound files and start with `D0 CF 11 E0 A1 B1 1A E1`, like old Word and Excel files. TrID tells `.mxd` files apart by words inside them, such as "Greenwich" and "Spheroid"; it was made from 131 files.

## Versions and variants

| Ending | Program | Content |
|---|---|---|
| `.mxd` | ArcMap | map document |
| `.mxt` | ArcMap | template for map documents |
| `.sxd` | ArcScene | 3D scene |
| `.3dd` | ArcGlobe | 3D globe |

The layout changed with the releases of ArcGIS. ArcMap can save a copy for 8.3, 9.0/9.1, 9.2, 9.3, 10.0, 10.1/10.2 and 10.3 to 10.7. An older ArcMap does not open a document of a newer group.

## What opens it

| Program | What it does |
|---|---|
| ArcMap, ArcScene, ArcGlobe (Windows, closed) | the original programs; Esri retired ArcGIS Desktop on 1 March 2026 |
| ArcGIS Pro (Windows, closed) | imports `.mxd`, `.sxd` and `.3dd` into a project of its own |
| SLYR, full version | brings `.mxd` documents into QGIS; the free edition does not |

## Documentation

- [Saving a map](https://desktop.arcgis.com/en/arcmap/latest/map/working-with-arcmap/saving-a-map.htm), Esri: what is in the document and the versions
- [Supported data types and items](https://pro.arcgis.com/en/pro-app/latest/help/projects/supported-data-types-and-items.htm), Esri: what ArcGIS Pro imports
- [Extensions of ArcGIS files](https://people.wou.edu/~taylors/es341/arc_gis_file_extensions.pdf), handout of Western Oregon University
- [SLYR](https://github.com/north-road/slyr/blob/896136f195ef8d7ebe7e78c2e5bfd4e7d91c2149/README.md) by North Road
- [TrID, list of file types](https://mark0.net/soft-trid-deflist.html)

## Samples

From the data disc of ArcView 9.3:

- [`Imagery and Shaded Relief (Global).mxd`](https://archive.org/download/arcview93/Elev_Image_2008.ISO/Imagery%20and%20Shaded%20Relief%20%28Global%29.mxd) (1,795,072 bytes)
- [`Global Elevation.mxd`](https://archive.org/download/arcview93/Elev_Image_2008.ISO/Global%20Elevation.mxd) (2,330,112 bytes)
- [`World Images.mxd`](https://archive.org/download/arcview93/Elev_Image_2008.ISO/World%20Images.mxd) (2,579,968 bytes)

No `.sxd` or `.3dd` file was found.

## Original software

- [ArcGIS Desktop 10, education edition](https://archive.org/details/ArcGIS_Desktop_Education_Edition_121230_ERSI_10_2010), Esri, 2010, for Windows
- [ArcView 9.3](https://archive.org/details/arcview93), Esri, 2008, for Windows; the item says that the program has to be activated

## Related formats

- [ArcGIS layer file (LYR, LYRX)](../a/arcgis-layer.md): a single layer, saved from the same program
- [ArcGIS map package (MPK, MPKX)](../a/arcgis-map-package.md): a map document packed with its data
- [ArcReader published map (PMF)](../a/arcreader-published-map.md): a map document made ready for the free viewer
- [ArcView GIS project (APR)](../a/arcview-3-project.md): the project file of the older ArcView
- [Esri file geodatabase (GDB)](../e/esri-file-geodatabase.md): a home of the data that the map shows

## Technical specification

Esri has not published the layout. The outer shell is the OLE compound file of Microsoft, a small file system inside one file.

## Open questions and notes

- The number of the version inside the file has not been described here.

## Sources

- [Saving a map](https://desktop.arcgis.com/en/arcmap/latest/map/working-with-arcmap/saving-a-map.htm)
- [Supported data types and items](https://pro.arcgis.com/en/pro-app/latest/help/projects/supported-data-types-and-items.htm)
- [Extensions of ArcGIS files](https://people.wou.edu/~taylors/es341/arc_gis_file_extensions.pdf)
- [SLYR](https://github.com/north-road/slyr/blob/896136f195ef8d7ebe7e78c2e5bfd4e7d91c2149/README.md)
- [TrID, list of file types](https://mark0.net/soft-trid-deflist.html)
