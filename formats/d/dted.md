---
id: dted
name: "DTED"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["dt0", "dt1", "dt2", "dted", "avg", "min", "max"]
mime_types: []
platforms: []
developers: []
first_released: "~1979"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["digitalTerrainElevationData"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# DTED

No description yet.

## How to recognise it

Names other tools give it: `Digital Terrain Elevation Data`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| GDAL | decodes the picture: levels 0, 1 and 2 |
| tkimgConvert | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://en.wikipedia.org/wiki/DTED>

## Samples

- [dexvert samples: digitalTerrainElevationData](https://sembiance.com/fileFormatSamples/image/digitalTerrainElevationData/)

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
- [gdal: `doc/source/drivers/raster/dted.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/dted.rst)
- [dexvert: `src/format/image/digitalTerrainElevationData.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/digitalTerrainElevationData.js)
