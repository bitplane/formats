---
id: shapefile
name: "Shapefile"
also_known_as: []
kinds: ["vector"]
extensions: ["shp"]
mime_types: []
platforms: []
developers: []
first_released: "~1991"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["esriShape"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# Shapefile

No description yet.

## How to recognise it

Names other tools give it: `ArcView Shape`, `ESRI Shapefile`, `ESRI ArcGIS Shapefile`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| vibe2svg (AI-written decoder in dexvert) | decodes the picture |
| GDAL (vector driver) | decodes the picture: built in |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://en.wikipedia.org/wiki/Shapefile>

## Samples

- [dexvert samples: esriShape](https://sembiance.com/fileFormatSamples/image/esriShape/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [dexvert: `src/format/image/esriShape.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/esriShape.js)
- [gdal: `doc/source/drivers/vector/shapefile.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/vector/shapefile.rst)
