---
id: usgs-doq
name: "USGS DOQ"
also_known_as: ["Digital Orthophoto Quadrangle"]
kinds: ["scientific or geospatial"]
extensions: ["doq"]
mime_types: []
platforms: []
developers: ["United States Geological Survey"]
first_released: "<=1997"
date_basis: "sourced; USGS calls files from before 1997 the old standard"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# USGS DOQ

Photos of the land from the air, corrected so that they fit on a map. The United States Geological Survey (USGS) made them for large parts of the country. A pixel is one metre wide.

## How to recognise it

The newer kind begins with the text `BEGIN_USGS_DOQ_HEADER`. The older kind has no signature.

## Versions and variants

| Kind | What changed | Source |
|---|---|---|
| before 1997 | a short header without names | [USGS](https://pubs.usgs.gov/fs/2001/0057/report.pdf) |
| later | a text header, with a name before each value | [USGS](https://pubs.usgs.gov/fs/2001/0057/report.pdf) |

USGS also gave out the photos as [GeoTIFF](../g/geotiff.md) and [JPEG](../j/jpeg.md) files.

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads the usual kinds, old (DOQ1) and new (DOQ2) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Fact sheet 057-01](https://pubs.usgs.gov/fs/2001/0057/report.pdf), USGS, May 2001: a short description
- [DOQ1](https://gdal.org/drivers/raster/doq1.html) and [DOQ2](https://gdal.org/drivers/raster/doq2.html), GDAL

The standard itself was on a USGS server that no longer exists.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [USGS ASCII DEM](../u/usgs-ascii-dem.md): the heights used to correct the photos

## Technical specification

The newer header is text, up to `END_USGS_DOQ_HEADER`. It gives the size as `SAMPLES_AND_LINES`, the length of the header as `BYTE_COUNT`, and the place on the map. Then come the pixels, not packed: 8 bits for grey, or 24 bits for colour.

In the older header, GDAL reads the height at byte 144 and the width at byte 150, both as text of 6 letters.

## Open questions and notes

None recorded yet.

## Sources

- [gdal: `doc/source/drivers/raster/doq1.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/doq1.rst)
- Date: <https://pubs.usgs.gov/fs/2001/0057/report.pdf>
- [GDAL: `frmts/raw/doq2dataset.cpp`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/frmts/raw/doq2dataset.cpp)
- [GDAL: `frmts/raw/doq1dataset.cpp`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/frmts/raw/doq1dataset.cpp)
