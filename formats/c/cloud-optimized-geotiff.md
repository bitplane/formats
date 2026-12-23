---
id: cloud-optimized-geotiff
name: "Cloud Optimized GeoTIFF"
also_known_as: ["COG"]
kinds: ["scientific or geospatial"]
extensions: ["tif"]
mime_types: []
platforms: []
developers: []
first_released: "~2016"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples"]
---

# Cloud Optimized GeoTIFF

A [GeoTIFF](../g/geotiff.md) map or satellite picture whose parts are put in a fixed order. A program can then fetch only the piece it needs from a web server, instead of the whole file.

## How to recognise it

It is a [TIFF](../t/tiff.md) or [BigTIFF](../b/bigtiff.md) file. If GDAL wrote it, the text `GDAL_STRUCTURAL_METADATA_SIZE=` follows the TIFF header.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| First files | around 2016 | A way of using GeoTIFF, worked out around GDAL | [Wikipedia](https://en.wikipedia.org/wiki/Cloud_Optimized_GeoTIFF) |
| OGC standard | 14 July 2023 | Made an official standard, number 21-026 | [OGC 21-026](https://docs.ogc.org/is/21-026/21-026.html) |

## What opens it

| Program | What it does |
|---|---|
| Pillow | only as a TIFF file; extra data may be ignored |
| ImageMagick | only as a TIFF file; extra data may be ignored |
| image-rs | only as a TIFF file; extra data may be ignored |
| GDAL | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OGC Cloud Optimized GeoTIFF Standard](https://docs.ogc.org/is/21-026/21-026.html)
- [GDAL: COG driver](https://gdal.org/en/stable/drivers/raster/cog.html), with the order of the parts
- [cogeo.org](https://cogeo.org/), an introduction

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [GeoTIFF](../g/geotiff.md): the format it is a kind of
- [TIFF](../t/tiff.md) and [BigTIFF](../b/bigtiff.md): the file underneath

## Technical specification

From the OGC standard and GDAL. The picture is cut into tiles, 512 × 512 pixels by default in GDAL. Smaller copies of the whole picture, called overviews, are in the same file. In files from GDAL all lists that describe the pictures come first, then the tiles of the smallest copy, and the full picture last. GDAL also writes a short text after the header that tells its reader which shortcuts are safe, and puts the length of each tile in front of it.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia: Cloud Optimized GeoTIFF](https://en.wikipedia.org/wiki/Cloud_Optimized_GeoTIFF) (around 2016)
- [gdal: `doc/source/drivers`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers)
