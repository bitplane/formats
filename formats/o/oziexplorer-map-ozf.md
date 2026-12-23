---
id: oziexplorer-map-ozf
name: "OziExplorer map / OZF"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["ozf2", "ozf3", "map"]
mime_types: []
platforms: []
developers: []
first_released: "~1997"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification", "samples"]
---

# OziExplorer map / OZF

No description yet.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| GDAL≤3.10 | decodes the picture: OZF2 and OZFX3 only, not the newer version 4; this driver was taken out in GDAL 3.11 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://gdal.org/drivers/raster/map.html>

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- GDAL removed: the MAP driver reads only the text file that points at the picture
- it does not decode OZF

## Sources

- Date: no source
- [gdal: `doc/source/development/rfc/rfc108_driver_removal_3_11.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/development/rfc/rfc108_driver_removal_3_11.rst)
