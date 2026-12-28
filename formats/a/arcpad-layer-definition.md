---
id: arcpad-layer-definition
name: "ArcPad layer definition (APL)"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["apl"]
mime_types: []
platforms: ["Windows CE"]
developers: ["Esri"]
first_released: "<=2002"
date_basis: "sourced limit: the manual of ArcPad 6, April 2002, names the files"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "original software"]
---

# ArcPad layer definition (APL)

Tells ArcPad, Esri's map program for handheld computers, how to show a shapefile and which forms and scripts go with it.

## How to recognise it

Text in XML with the main element `ArcPad`. The file has the same name as the shapefile beside it.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| ArcPad (closed) | the original program |

## Documentation

- [ArcPad 10.2, files of ArcPad](https://resourcesbeta.arcgis.com/en/help/arcpad/10.2/sdk/concepts/01q0/01q000000056000000.htm)
- [Layer definition, list of the XML elements](https://resources.arcgis.com/en/help/arcpad/10.2/sdk/xml/Layer%20Definition_xsd.html)
- [Using ArcPad](https://archive.org/details/manualzilla-id-7248848), Esri, 2002: the manual of ArcPad 6 for Windows CE

## Samples

Each lies beside a shapefile of the same name:

- [`county.APL`](https://github.com/APSU-GIS-Center/sinkhole-mapping/blob/a55377e35e30c04669c33d63b87d74fa8fadeaca/data/County%20Outline/county.APL) (519 bytes), a county outline
- [`Cottonseed Stations-FR.APL`](https://github.com/jhedigerdvm/Survival/blob/1cbd3799a190636786b54a653e792826bb050c24/raw/faith_shp/Cottonseed%20Stations-FR.APL) (642 bytes) and [`Road-FR.APL`](https://github.com/jhedigerdvm/Survival/blob/1cbd3799a190636786b54a653e792826bb050c24/raw/faith_shp/Road-FR.APL) (5,851 bytes), feeding stations and roads
- [`TomKat_ranch_boundary.APL`](https://github.com/pointblue/TomKat/blob/9037da287e17ec537649ae88c3c19152a5218153/GIS/TomKat_ranch_boundary.APL) (9,071 bytes), the boundary of a ranch

## Original software

- [Page of the maker](https://web.archive.org/web/20101223174520/http://www.esri.com:80/software/arcgis/arcpad/download.html), Esri, December 2010: an evaluation version of ArcPad 10, which runs for 20 minutes at a time. Whether the file itself was saved was not found out

## Related formats

- [Shapefile](../s/shapefile.md): the map data itself
- [ArcPad AXF](../a/arcpad-axf.md): keeps the layer definitions inside, so it needs no `.apl`
- [ArcPad graphics layer](../a/arcpad-graphics-layer.md): another file of ArcPad

## Technical specification

Esri publishes the elements. `LAYER` holds the settings of the layer, `FORMS` and `FORM` the forms.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Using ArcPad](https://archive.org/details/manualzilla-id-7248848), the manual of ArcPad 6, April 2002. Also the platform
- [ArcPad 10.2, files of ArcPad](https://resourcesbeta.arcgis.com/en/help/arcpad/10.2/sdk/concepts/01q0/01q000000056000000.htm)
- [Layer definition, list of the XML elements](https://resources.arcgis.com/en/help/arcpad/10.2/sdk/xml/Layer%20Definition_xsd.html)
