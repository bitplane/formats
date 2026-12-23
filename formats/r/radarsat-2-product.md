---
id: radarsat-2-product
name: "RADARSAT-2 product"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["xml", "tif"]
mime_types: []
platforms: []
developers: []
first_released: "2007"
date_basis: "sourced; the year of the satellite's launch"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["versions", "samples"]
---

# RADARSAT-2 product

Radar pictures of the earth from the Canadian satellite RADARSAT-2. A product is a folder with [TIFF](../t/tiff.md) pictures and several XML files.

## How to recognise it

The folder has a file called `product.xml`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads some of the products, and can apply the calibration |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [RS2](https://gdal.org/drivers/raster/rs2.html), GDAL. It names a RADARSAT document, RN-RP-51-27, which was not found online
- [Wikipedia: RADARSAT-2](https://en.wikipedia.org/wiki/RADARSAT-2)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [TIFF](../t/tiff.md): the pictures

## Technical specification

From GDAL's documentation. `product.xml` names the pictures and gives points on the earth. Some products have two parts for each pixel (complex numbers), 16 bits each, which ordinary TIFF programs cannot show. Other XML files have the tables for calibration.

## Open questions and notes

None recorded yet.

## Sources

- [gdal: `doc/source/drivers/raster/rs2.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/rs2.rst)
- Date: <https://en.wikipedia.org/wiki/RADARSAT-2>
