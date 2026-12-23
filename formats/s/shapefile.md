---
id: shapefile
name: "Shapefile"
also_known_as: []
kinds: ["vector"]
extensions: ["shp"]
mime_types: ["application/vnd.shp"]
platforms: []
developers: ["Esri"]
first_released: "~1991"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["esriShape"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# Shapefile

A format for map data by Esri, first used in ArcView GIS version 2. It holds points, lines and areas, and a table with facts about each one.

## How to recognise it

The `.shp` file starts with `00 00 27 0A` (the number 9994). A shapefile is a set of files with the same name. `.shp` holds the shapes, `.shx` an index and `.dbf` the table. All three are needed. A `.prj` file with the map projection is common.

## Versions and variants

| Shape type | Holds |
|---|---|
| Point, MultiPoint | points |
| PolyLine | lines |
| Polygon | areas |
| MultiPatch | surfaces in 3D |

Most also come with a height (Z) or a measure (M).

## What opens it

| Program | What it does |
|---|---|
| vibe2svg | AI-written; draws the shapes as SVG |
| GDAL | reads and writes all kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ESRI Shapefile Technical Description](https://www.esri.com/content/dam/esrisites/sitecore-archive/Files/Pdfs/library/whitepapers/pdfs/shapefile.pdf), July 1998: the official specification
- [Library of Congress: ESRI Shapefile](https://www.loc.gov/preservation/digital/formats/fdd/fdd000280.shtml)
- [GDAL: ESRI Shapefile](https://gdal.org/en/stable/drivers/vector/shapefile.html)
- [Wikipedia: Shapefile](https://en.wikipedia.org/wiki/Shapefile)

## Samples

- [dexvert samples: esriShape](https://sembiance.com/fileFormatSamples/image/esriShape/)

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

The `.shp` file has a 100-byte header and then one record for each shape. A record starts with its number and length, high byte first. The shape itself is low byte first: a type number, usually a surrounding box, and the points as 64-bit floating-point numbers. The file has no colours or line styles.

## Open questions and notes

- Sources only say that it came out in the early 1990s. The exact year was not found.

## Sources

- Date: no source
- [dexvert: `src/format/image/esriShape.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/esriShape.js)
- [gdal: `doc/source/drivers/vector/shapefile.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/vector/shapefile.rst)
- <https://www.loc.gov/preservation/digital/formats/fdd/fdd000280.shtml>
- <https://en.wikipedia.org/wiki/Shapefile>
