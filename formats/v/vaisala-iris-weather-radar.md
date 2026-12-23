---
id: vaisala-iris-weather-radar
name: "Vaisala IRIS weather radar"
also_known_as: ["IRIS"]
kinds: ["scientific or geospatial"]
extensions: ["ppi"]
mime_types: []
platforms: []
developers: ["Vaisala"]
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
needs: ["date", "versions", "specification", "samples"]
---

# Vaisala IRIS weather radar

Weather radar products made by Vaisala's IRIS software: maps of rain, wind or cloud height worked out from a radar's sweeps.

## How to recognise it

GDAL tells the files by two numbers of 2 bytes, low byte first: 27 at the start (`1B 00`, the product header) and 26 at byte 12 (`1A 00`, the product configuration). It also checks that the date in the header makes sense.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads the PPI, CAPPI, RAIN1, RAINN, TOPS, VIL and MAX products; other kinds, some of which are not pictures, are left out; does not write |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://gdal.org/drivers/raster/iris.html>

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- No date was found for the program or its files. The maker's page for the product is gone.

## Sources

- Date: no source
- [gdal: `doc/source/drivers/raster/iris.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/iris.rst)
- [GDAL: `frmts/iris/irisdataset.cpp`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/frmts/iris/irisdataset.cpp)
