---
id: dted
name: "DTED"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["dt0", "dt1", "dt2", "dted", "avg", "min", "max"]
mime_types: []
platforms: []
developers: ["US National Geospatial-Intelligence Agency"]
first_released: "~1979"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["digitalTerrainElevationData"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# DTED

DTED (Digital Terrain Elevation Data) is the height map format of the US military, kept by the National Geospatial-Intelligence Agency. A file holds the heights of a piece of land on a regular grid.

## How to recognise it

Files begin with `UHL`. TrID also checks for `DTED` at offset 139.

## Versions and variants

| Level | Extension | Distance between points | Source |
|---|---|---|---|
| 0 | `.dt0` | about 900 m | [Wikipedia: DTED](https://en.wikipedia.org/wiki/DTED) |
| 1 | `.dt1` | about 90 m | [Wikipedia: DTED](https://en.wikipedia.org/wiki/DTED) |
| 2 | `.dt2` | about 30 m | [Wikipedia: DTED](https://en.wikipedia.org/wiki/DTED) |

Levels 3 to 5 have been proposed but not standardised.

## What opens it

| Program | What it does |
|---|---|
| GDAL | levels 0, 1 and 2, as 16-bit heights; can also write |
| tkimgConvert | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Specification: MIL-PRF-89020B, linked from [Wikipedia: DTED](https://en.wikipedia.org/wiki/DTED)
- [GDAL: DTED](https://gdal.org/en/stable/drivers/raster/dted.html)

## Samples

- [dexvert samples: digitalTerrainElevationData](https://sembiance.com/fileFormatSamples/image/digitalTerrainElevationData/)

## Original software

None recorded yet.

## Related formats

- [DFAD](../d/dfad.md), the matching data on the surface: what stands and grows on the terrain.

## Technical specification

Big-endian, uncompressed 16-bit heights. Negative heights are stored as a sign and a size, not in two's complement. Files hold checksums, which GDAL can test.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [gdal: `doc/source/drivers/raster/dted.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/dted.rst)
- [dexvert: `src/format/image/digitalTerrainElevationData.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/digitalTerrainElevationData.js)
- [Wikipedia: DTED](https://en.wikipedia.org/wiki/DTED)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Digital Terrain Elevation Data)
