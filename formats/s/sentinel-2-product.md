---
id: sentinel-2-product
name: "Sentinel-2 product"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["safe"]
mime_types: []
platforms: []
developers: ["European Space Agency"]
first_released: "~2015"
date_basis: "estimate, with a sourced limit of >=2015"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Sentinel-2 product

Pictures of the Earth from the European Space Agency's Sentinel-2 satellites, in 13 bands of visible and infrared light. The first was launched on 23 June 2015.

## How to recognise it

A folder with a main `.xml` file, whose name is typically like `S2A_OPER_MTD_SAFL1C_....xml`. It is often a ZIP file.

## Versions and variants

| Level | What it is |
|---|---|
| 1B | pieces of about 25x23 km, as the satellite saw them |
| 1C | fitted to a map, in squares of 100x100 km |
| 2A | as 1C, with light values as they would be at the ground |

Level 1C also comes in a "Safe Compact" form. From GDAL's documentation.

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads levels 1B, 1C and 2A, also inside a ZIP file; needs a JPEG 2000 driver; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GDAL: Sentinel-2 Products](https://gdal.org/en/stable/drivers/raster/sentinel2.html)
- [Wikipedia: Sentinel-2](https://en.wikipedia.org/wiki/Sentinel-2)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [JPEG 2000](../j/jpeg-2000-codestream.md): the pictures inside
- [Sentinel-1 SAFE](../s/sentinel-1-safe.md)

## Technical specification

XML files describe the product. Each band is a separate JPEG 2000 file. Four bands have pixels of 10 metres, six of 20 metres and three of 60 metres.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Sentinel-2>
- [gdal: `doc/source/drivers/raster/sentinel2.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/sentinel2.rst)
