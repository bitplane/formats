---
id: arcpad-graphics-layer
name: "ArcPad graphics layer"
also_known_as: ["APG"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["apg"]
mime_types: []
platforms: []
developers: ["Esri"]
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
needs: ["date", "samples", "second reader"]
---

# ArcPad graphics layer

A sheet for sketches and notes in ArcPad, Esri's program for maps on handheld computers. Points, lines, areas and texts are drawn over the map in the field. The file is XML.

## How to recognise it

An XML file with the root element `ArcPad`, followed by the element `FEATURESET`.

## Versions and variants

Esri publishes a schema for ArcPad 10.0 and one for 10.2. A photo layer (`.aph`) is a sister format with the same symbols: it says how photos with a position are shown on the map, and does not list them.

## What opens it

| Program | What it does |
|---|---|
| [ArcPad](https://help.arcgis.com/en/arcpad/10.0/help/00s1/00s1000000r8000000.htm) | the program itself, closed and commercial. Tools for ArcGIS import and export the files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Schema of the graphics layer](https://help.arcgis.com/en/arcpadstudio/10.0/xml/ArcPad%20Graphic%20Layer%20File_xsd~e-ArcPad~e-FEATURESET.html), Esri, for ArcPad 10.0
- [POINT](https://resources.arcgis.com/en/help/arcpad/10.2/sdk/xml/Graphic%20Layer_xsd~e-POINT.html), [COORDSYS](https://resources.arcgis.com/en/help/arcpad/10.2/sdk/xml/Graphic%20Layer_xsd~e-COORDSYS.html), [ENVELOPE](https://resources.arcgis.com/en/help/arcpad/10.2/sdk/xml/Graphic%20Layer_xsd~e-ENVELOPE.html) and [TEXTSYMBOL](https://resources.arcgis.com/en/help/arcpad/10.2/sdk/xml/Graphic%20Layer_xsd~e-TEXTSYMBOL.html), four elements from the schema for 10.2
- [Overview of graphics layer](https://help.arcgis.com/en/arcpad/10.0/help/00s1/00s1000000r8000000.htm), Esri's help for ArcPad 10

## Samples

None recorded yet.

## Original software

- ArcPad by Esri

## Related formats

- [ArcPad AXF](../a/arcpad-axf.md): the database for whole ArcPad projects
- [Shapefile](../s/shapefile.md): ArcPad's usual layer, with one kind of shape for each file

## Technical specification

This is the order of the elements in the schema. No file was opened.

| Element | What it holds |
|---|---|
| `COORDSYS` | the projection, in the attribute `string` |
| `ENVELOPE` | the bounds of the layer: `minx`, `miny`, `maxx`, `maxy` |
| `FEATURES` | one or more `FEATURE` elements |
| `METADATA` | notes about the layer |

A `FEATURE` has three parts:

- `GEOMETRY` with a `type` and bounds. The types are `point`, `polyline` and `polygon`, each also with an ending `z` or `m`, and `rect`, `ellipse` and `circle`. In it lie `POINT` elements with `x` and `y`, or `PART` elements, which have a type, bounds and points of their own
- `SYMBOL`: how it is drawn. There are simple and complex symbols for lines and areas, simple markers (circle, square, cross, triangle, star, X, diamond), markers from a TrueType font or a picture, areas filled with a picture, and groups of symbols
- `TEXT` with the attribute `text` and a `TEXTSYMBOL`: font, size, style, colour, angle, how it is aligned, and whether it runs from right to left

Coordinates are in map units and are floating point numbers.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Schema of the graphics layer](https://help.arcgis.com/en/arcpadstudio/10.0/xml/ArcPad%20Graphic%20Layer%20File_xsd~e-ArcPad~e-FEATURESET.html)
- [POINT](https://resources.arcgis.com/en/help/arcpad/10.2/sdk/xml/Graphic%20Layer_xsd~e-POINT.html)
- [COORDSYS](https://resources.arcgis.com/en/help/arcpad/10.2/sdk/xml/Graphic%20Layer_xsd~e-COORDSYS.html)
- [ENVELOPE](https://resources.arcgis.com/en/help/arcpad/10.2/sdk/xml/Graphic%20Layer_xsd~e-ENVELOPE.html)
- [TEXTSYMBOL](https://resources.arcgis.com/en/help/arcpad/10.2/sdk/xml/Graphic%20Layer_xsd~e-TEXTSYMBOL.html)
- [Overview of graphics layer](https://help.arcgis.com/en/arcpad/10.0/help/00s1/00s1000000r8000000.htm)
