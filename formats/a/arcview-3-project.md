---
id: arcview-3-project
name: "ArcView GIS project (APR)"
also_known_as: ["ArcView 3 project", "ArcView legend", "AVL"]
kinds: ["scientific or geospatial", "document, catalogue or container"]
extensions: ["apr", "avl", "def"]
mime_types: []
platforms: ["Windows", "Unix", "Classic Mac OS"]
developers: ["Esri"]
first_released: "<=1996"
date_basis: "sourced limit: [disc of ArcView GIS 3.0](https://archive.org/details/1996-arcview-gis-30), September 1996; [version 1.0 was of 1991](https://en.wikipedia.org/wiki/ArcView_3.x)"
registry_ids:
  just_solve: ""
  pronom: ["fmt/332"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["specification", "versions"]
---

# ArcView GIS project (APR)

The project of ArcView GIS 3, the desktop map program that Esri sold before ArcGIS. The project holds the views, tables, charts, layouts and scripts. The map data stays in other files, mostly shapefiles.

## How to recognise it

It is a text file. PRONOM gives this start:

`/3.0` to `/3.3`, line end `0D 0A`, `(ODB.1`

As bytes: `2F 33 2E 30 0D 0A 28 4F 44 42 2E 31`, where the fourth byte runs from `30` to `33`.

## Versions and variants

The number after the slash is the version of ArcView. Version 3.3 of May 2002 was the last.

`.avl` is a legend: the colours and symbols of one layer. PRONOM lists `.apr` and `.def` for the text format.

## What opens it

| Program | What it does |
|---|---|
| ArcView GIS 3 (Windows, Unix, Mac OS up to 3.0a, closed) | the original program |

## Documentation

- [ArcView project in PRONOM](https://pronom.nationalarchives.gov.uk/fmt/332)
- [ArcView 3.x on Wikipedia](https://en.wikipedia.org/wiki/ArcView_3.x)
- [Extensions of ArcGIS files](https://people.wou.edu/~taylors/es341/arc_gis_file_extensions.pdf), handout of Western Oregon University
- [Notes on the AVL format](http://blogs.ugidotnet.org/gissharpblog/archive/2005/01/13/9215.aspx), January 2005, by a programmer

## Samples

- [ArcView GIS tutorial disc](https://archive.org/details/ArcView_GS_Tutorial_Disc_for_Windows_76002_GIS_by_ESRI_1997), 1997: `INTROAV/DATA/GTKAV.APR` of January 1997 (not opened)

## Original software

- [ArcView GIS 3.0](https://archive.org/details/1996-arcview-gis-30), Esri, September 1996, for Windows NT and 3.x
- [ArcView GIS tutorial disc](https://archive.org/details/ArcView_GS_Tutorial_Disc_for_Windows_76002_GIS_by_ESRI_1997), Esri, 1997, for Windows

None of them was opened for this page.

## Related formats

- [Shapefile](../s/shapefile.md): the map data of ArcView
- [ArcGIS map document (MXD, SXD, 3DD)](../a/arcgis-map-document.md): the document of the program that came after it
- [Artemis Presents! document](../a/artemis-presents.md) uses `.apr` for something else

## Technical specification

Text, made of objects. The name `ODB` in the first lines stands for the object database of ArcView. Esri published no description. A programmer who worked out the legend file (`.avl`) gives this:

- `.avl` is in the same ODB form: text that stands for an object of Avenue, the script language of ArcView.
- First comes a line with the version, then the objects. Each has the name of its class, a number, and its attributes.
- An attribute can point to another object by its number.
- Strings are escaped as in C. Lines longer than 512 bytes are split.

## Open questions and notes

- No `.avl` file was opened to check the description of it.

## Sources

- [ArcView project in PRONOM](https://pronom.nationalarchives.gov.uk/fmt/332)
- [ArcView 3.x on Wikipedia](https://en.wikipedia.org/wiki/ArcView_3.x)
- [Extensions of ArcGIS files](https://people.wou.edu/~taylors/es341/arc_gis_file_extensions.pdf)
- [Notes on the AVL format](http://blogs.ugidotnet.org/gissharpblog/archive/2005/01/13/9215.aspx)
