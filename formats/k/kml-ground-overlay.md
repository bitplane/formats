---
id: kml-ground-overlay
name: "KML ground overlay (KMZ)"
also_known_as: ["Keyhole Markup Language"]
kinds: ["scientific or geospatial"]
extensions: ["kmz", "kml"]
mime_types: ["application/vnd.google-earth.kmz", "application/vnd.google-earth.kml+xml"]
platforms: []
developers: ["Keyhole", "Google", "Open Geospatial Consortium"]
first_released: "2004"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# KML ground overlay (KMZ)

A way to lay an ordinary PNG or JPEG picture over a map in Google Earth. KML is an XML text file that names the picture and says which area it covers; KMZ is a ZIP file holding the KML and the pictures. It isn't a picture format of its own.

## How to recognise it

A `.kmz` file is a ZIP (`PK`) with one main `.kml` file inside. A `.kml` file is XML text.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Keyhole's own KML | not found | Made for Keyhole Earth Viewer, later called Google Earth | [Wikipedia](https://en.wikipedia.org/wiki/Keyhole_Markup_Language) |
| KML 2.2 | 14 April 2008 | Became an OGC standard | [Wikipedia](https://en.wikipedia.org/wiki/Keyhole_Markup_Language) |
| KML 2.3 | 4 August 2015 | Later OGC version | [Wikipedia](https://en.wikipedia.org/wiki/Keyhole_Markup_Language) |

A "super-overlay" is a big picture cut into tiles at several sizes, each with its own small KML file.

## What opens it

| Program | What it does |
|---|---|
| Google Earth | the program it was made for |
| GDAL | reads and writes super-overlays (`KMLSuperoverlay` driver): puts the PNG and JPEG tiles together into one picture with its map position |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Wikipedia: Keyhole Markup Language](https://en.wikipedia.org/wiki/Keyhole_Markup_Language)
- [GDAL: KMLSuperoverlay](https://gdal.org/en/stable/drivers/raster/kmlsuperoverlay.html)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [PNG](../p/png.md) and [JPEG](../j/jpeg.md): the pictures inside

## Technical specification

The pixels are plain PNG or JPEG files. The KML text gives the file name and the edges of the area it covers.

## Open questions and notes

- The OGC standard was not opened in this pass.

## Sources

- Date: <https://en.wikipedia.org/wiki/Keyhole_Markup_Language>
- [gdal: `doc/source/drivers/raster/kmlsuperoverlay.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/kmlsuperoverlay.rst)
