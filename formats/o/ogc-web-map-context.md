---
id: ogc-web-map-context
name: "OGC Web Map Context (CML)"
also_known_as: ["WMC", "Web Map Context Document", "ViewContext"]
kinds: ["scientific or geospatial", "document, catalogue or container"]
extensions: ["cml", "xml"]
mime_types: []
platforms: ["any"]
developers: ["Open Geospatial Consortium"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "documentation only"
status: researched
needs: ["date", "second reader"]
---

# OGC Web Map Context (CML)

A small text file that describes a map view made of layers from web map servers: which servers, which layers, which part of the world and how large. A program can rebuild the view from it. It holds no picture.

## How to recognise it

XML with the root `ViewContext` in the name space `http://www.opengis.net/context`.

## Versions and variants

| Version | Document |
|---|---|
| 0.1.4, 0.1.7 | early versions |
| 1.0 | 03-036r2 |
| 1.1 | 05-005, with the correction 08-050 |

A newer standard, OWS Context of 2013, does the same for more kinds of servers.

## What opens it

| Program | What it does |
|---|---|
| Programs for web maps | none was checked for this page |

## Documentation

- [Web Map Context](https://www.ogc.org/standards/wmc/), OGC: the versions
- [context.xsd](https://schemas.opengis.net/context/1.1.0/context.xsd), schema of version 1.1
- [Standard 1.1, 05-005](https://docs.ogc.org/is/05-005/05-005/pdf), not opened
- [Standard 1.0, 03-036r2](https://docs.ogc.org/is/03-036r2/03-036r2/pdf), not opened

## Samples

- [context.xml](http://schemas.opengis.net/context/1.1.0/context.xml), example of the OGC

## Original software

None recorded yet.

## Related formats

- [QGIS project (QGS, QGZ)](../q/qgis-project.md): project with layers, also from map servers

## Technical specification

| Element | Content |
|---|---|
| `ViewContext` | root with `version` and `id` |
| `General` | size of the window (`Window`), area with its coordinate system (`BoundingBox`), title and other data |
| `LayerList` | the layers with their servers |

## Open questions and notes

- `.cml` is also the ending of Chemical Markup Language, a different XML format.

## Sources

- Date: no source
- [Web Map Context](https://www.ogc.org/standards/wmc/)
- [context.xsd](https://schemas.opengis.net/context/1.1.0/context.xsd)
