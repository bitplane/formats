---
id: arcgis-map-package
name: "ArcGIS map package (MPK, MPKX)"
also_known_as: ["Map package"]
kinds: ["scientific or geospatial", "document, catalogue or container"]
extensions: ["mpk", "mpkx"]
mime_types: []
platforms: ["Windows"]
developers: ["Esri"]
first_released: "<=2012"
date_basis: "sourced limit: [help of ArcGIS Online, 10.1](https://resources.arcgis.com/en/help/main/10.1/01w1/01w10000002z000000.htm); 10.1 is of 2012"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples", "specification", "date"]
---

# ArcGIS map package (MPK, MPKX)

A map of ArcGIS packed into one file together with the geographic data that it shows, so that it can be sent to others. A map document alone only points to its data.

## How to recognise it

No mark was found in the sources. The ending `.mpk` is also used by [Dali](../d/dali.md) and by other programs.

## Versions and variants

| Ending | Program |
|---|---|
| `.mpk` | ArcMap |
| `.mpkx` | ArcGIS Pro |

## What opens it

| Program | What it does |
|---|---|
| ArcMap (Windows, closed) | the original program for `.mpk` |
| ArcGIS Pro (Windows, closed) | the original program for `.mpkx` |

## Documentation

- [Creating a map package](https://desktop.arcgis.com/en/arcmap/latest/map/working-with-arcmap/creating-a-map-package.htm), Esri
- [Supported items](https://enterprise.arcgis.com/en/portal/latest/use/supported-items.htm), Esri: list of the files that ArcGIS Enterprise takes

## Samples

None recorded yet.

## Original software

- [ArcGIS Desktop 10, education edition](https://archive.org/details/ArcGIS_Desktop_Education_Edition_121230_ERSI_10_2010), Esri, 2010, for Windows

It was not opened for this page.

## Related formats

- [ArcGIS map document (MXD, SXD, 3DD)](../a/arcgis-map-document.md): the map inside the package
- [ArcGIS layer file (LYR, LYRX)](../a/arcgis-layer.md): a layer package does the same for one layer

## Technical specification

The package holds the map document and the data of its layers. The sources opened do not give the kind of container.

## Open questions and notes

- Whether an `.mpk` is a ZIP or a 7z file needs a look at a real file.

## Sources

- [Creating a map package](https://desktop.arcgis.com/en/arcmap/latest/map/working-with-arcmap/creating-a-map-package.htm)
- [Supported items](https://enterprise.arcgis.com/en/portal/latest/use/supported-items.htm)
