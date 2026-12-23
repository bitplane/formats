---
id: sentinel-1-safe
name: "Sentinel-1 SAFE"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["safe"]
mime_types: []
platforms: []
developers: ["European Space Agency"]
first_released: "~2014"
date_basis: "estimate, with a sourced limit of >=2014"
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

# Sentinel-1 SAFE

Radar pictures of the Earth from the European Space Agency's Sentinel-1 satellites. The first was launched on 3 April 2014. SAFE stands for Standard Archive Format for Europe.

## How to recognise it

A folder whose name ends in `.SAFE`, with a file named `manifest.safe`.

## Versions and variants

SAFE is a general rule for storing satellite data. This is the kind used for Sentinel-1. The [Sentinel-2](../s/sentinel-2-product.md) kind is different.

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads Sentinel-1 radar products; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GDAL: Sentinel-1 SAFE](https://gdal.org/en/stable/drivers/raster/safe.html)
- [Wikipedia: Sentinel-1](https://en.wikipedia.org/wiki/Sentinel-1)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [TIFF](../t/tiff.md): the pictures inside
- [Sentinel-2 product](../s/sentinel-2-product.md)

## Technical specification

A folder. `manifest.safe` is an XML list of the parts. The `measurement` folder has one TIFF file for each strip of ground and each direction of the radar waves. XML files hold the details, including points with known positions on the ground.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Sentinel-1>
- [gdal: `doc/source/drivers/raster/safe.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/safe.rst)
