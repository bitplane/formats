---
id: arcpad-layer-definition
name: "ArcPad layer definition (APL)"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["apl"]
mime_types: []
platforms: []
developers: ["Esri"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "platform", "samples", "original software"]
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

## Samples

None recorded yet.

## Original software

- [Page of the maker](https://web.archive.org/web/20101223174520/http://www.esri.com:80/software/arcgis/arcpad/download.html), Esri, December 2010: an evaluation version of ArcPad 10, which runs for 20 minutes at a time. Whether the file itself was saved was not found out

It was not opened for this page.

## Related formats

- [Shapefile](../s/shapefile.md): the map data itself
- [ArcPad AXF](../a/arcpad-axf.md): keeps the layer definitions inside, so it needs no `.apl`
- [ArcPad graphics layer](../a/arcpad-graphics-layer.md): another file of ArcPad

## Technical specification

Esri publishes the elements. `LAYER` holds the settings of the layer, `FORMS` and `FORM` the forms.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [ArcPad 10.2, files of ArcPad](https://resourcesbeta.arcgis.com/en/help/arcpad/10.2/sdk/concepts/01q0/01q000000056000000.htm)
- [Layer definition, list of the XML elements](https://resources.arcgis.com/en/help/arcpad/10.2/sdk/xml/Layer%20Definition_xsd.html)
