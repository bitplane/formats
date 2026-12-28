---
id: arcgis-explorer-map
name: "ArcGIS Explorer map (NMF, NMC)"
also_known_as: ["ArcGIS Explorer document", "ArcGIS Explorer map content"]
kinds: ["scientific or geospatial"]
extensions: ["nmf", "nmc"]
mime_types: []
platforms: ["Windows"]
developers: ["Esri"]
first_released: "<=2009"
date_basis: "sourced limit: [Esri support, NIM046034](https://support.esri.com/en-us/bug/resource-center-nim046034): `.nmc` came with the release of June 2009, `.nmf` is older"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["specification", "date"]
---

# ArcGIS Explorer map (NMF, NMC)

Files of ArcGIS Explorer, a free globe and map viewer of Esri. `.nmf` is a whole map; opening it replaces what is on the screen. `.nmc` is one piece of content, such as a layer, which is added to the open map.

## How to recognise it

The `.nmf` samples are XML text. The first tag is `<esri:ArcGISExplorerDocument` or `<esri:ArcExplorerDocument`, with the address `http://www.esri.com/schemas/ArcGIS/9.2`. The layers of the map follow as `E2Layer` with their name and the address of their server.

No `.nmc` file was found.

## Versions and variants

| Ending | Content |
|---|---|
| `.nmf` | the whole map |
| `.nmc` | one layer or other content, from build 900 (June 2009) |

## What opens it

| Program | What it does |
|---|---|
| ArcGIS Explorer Desktop (Windows, closed) | the original program; retired on 1 October 2017 |

## Documentation

- [Resource center note NIM046034](https://support.esri.com/en-us/bug/resource-center-nim046034), Esri: the two endings
- [ArcGIS Explorer Desktop retired](https://community.esri.com/en/discussion/883791/arcgis-explorer-desktop-retired-10-1-2017), Esri Community
- [Supported items](https://enterprise.arcgis.com/en/portal/latest/use/supported-items.htm), Esri: gives January 2018 as the end of ArcGIS Explorer

## Samples

Maps of public data from GitHub:

- [`health-wells-arcgis-explorer.nmf`](https://github.com/jalbertbowden/hrva-data/raw/52a451eb8c3d04af7c1bf103eb94cf062c633322/chesapeake/gis/health-wells/health-wells-arcgis-explorer.nmf) (1,100 bytes)
- [`a-pol-basemap-arcgis-explorer.nmf`](https://github.com/jalbertbowden/hrva-data/raw/52a451eb8c3d04af7c1bf103eb94cf062c633322/chesapeake/gis/a-pol-basemap/a-pol-basemap-arcgis-explorer.nmf) (1,104 bytes)
- [`Elevation_DEM20ft_Contours.nmf`](https://github.com/jalbertbowden/north-carolina-data/raw/b18304c656a99f702f66a1e15aab7a604f83cbc2/gis/dem/elevation-dem-20ft-contours/Elevation_DEM20ft_Contours.nmf) (1,142 bytes)
- [`Mosquito_Adulticide_Zones.nmf`](https://github.com/jalbertbowden/hrva-data/raw/52a451eb8c3d04af7c1bf103eb94cf062c633322/chesapeake/gis/mosquito-adulticide-zones/Mosquito_Adulticide_Zones.nmf) (1,152 bytes)

A file that adds a tool to the program, with the other first tag:

- [`StreetViewer.CustomTaskUI.nmf`](https://github.com/nygeog/python/raw/7e1ba7e732cfad9706de8bd6e66481ea760e847c/arcpy/Scripts/ArcGIS/ArcExplorer_Streetviewer/StreetViewer/StreetViewer.CustomTaskUI.nmf) (1,876 bytes)

## Original software

- [ArcGIS Explorer, build 1500](https://web.archive.org/web/20111229002009/http://gisupdates.esri.com/ArcGISExplorer/Build1500/ArcGISExplorerDownload.exe), Esri, for Windows, saved in 2011
- [Its download page](https://web.archive.org/web/20101229220714/http://www.esri.com:80/software/arcgis/explorer/download.html), December 2010, with versions in other languages

## Related formats

- [ArcGIS map document (MXD, SXD, 3DD)](../a/arcgis-map-document.md): maps of the paid program
- [ArcReader published map (PMF)](../a/arcreader-published-map.md): maps for the other free viewer of Esri

## Technical specification

Not published, and no description by others was found.

## Open questions and notes

None recorded yet.

## Sources

- [Resource center note NIM046034](https://support.esri.com/en-us/bug/resource-center-nim046034)
- [ArcGIS Explorer Desktop retired](https://community.esri.com/en/discussion/883791/arcgis-explorer-desktop-retired-10-1-2017)
- [Supported items](https://enterprise.arcgis.com/en/portal/latest/use/supported-items.htm)
- First tags: seen in the samples linked above
