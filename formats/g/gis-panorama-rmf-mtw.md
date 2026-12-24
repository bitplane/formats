---
id: gis-panorama-rmf-mtw
name: "GIS Panorama RMF / MTW"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["rsw", "mtw"]
mime_types: []
platforms: []
developers: []
first_released: "~1995"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "specification", "samples"]
---

# GIS Panorama RMF / MTW

RMF (Raster Matrix Format) is the picture format of the map programs Integration and Panorama. There are two kinds: RSW for pictures and MTW for heights.

## How to recognise it

Extension `.rsw` or `.mtw`. Files begin with `RSW` or `MTW` and a zero byte.

## Versions and variants

| Kind | Values | Source |
|---|---|---|
| MTW | 16-bit whole or 32/64-bit floating-point heights | GDAL |
| RSW | palette or three colours | GDAL |

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads both kinds; see its documentation for what it writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GDAL: RMF driver](https://gdal.org/en/stable/drivers/raster/rmf.html)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Worldcraft RMF](../w/worldcraft-rmf.md): another format with the ending rmf

## Technical specification

GDAL's documentation only says that it is a simple format with tiles.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [gdal: `doc/source/drivers/raster/rmf.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/rmf.rst)
- [GDAL: RMF driver](https://gdal.org/en/stable/drivers/raster/rmf.html)
- [GDAL: `rmfdataset.cpp`](https://github.com/OSGeo/gdal/blob/master/frmts/rmf/rmfdataset.cpp)
