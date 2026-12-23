---
id: grass-raster-ascii-grid
name: "GRASS raster / ASCII grid"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: []
mime_types: []
platforms: []
developers: []
first_released: "~1984"
date_basis: "sourced limit: the year of the first version of the program"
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

# GRASS raster / ASCII grid

A text format for tables of heights and other values, used by the map program GRASS GIS to exchange its raster maps. Each number is one square on the map.

## How to recognise it

No signature. The first lines are names with numbers, such as `north:`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| GRASS GIS | original program: `r.in.ascii` and `r.out.ascii` read and write it |
| GDAL | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GRASS GIS: r.in.ascii](https://grass.osgeo.org/grass-stable/manuals/r.in.ascii.html)
- [GDAL: GRASS ASCII Grid](https://gdal.org/en/stable/drivers/raster/grassasciigrid.html)

## Samples

None recorded yet.

## Original software

- [GRASS GIS](https://grass.osgeo.org/), open source; writes the format

## Related formats

None recorded yet.

## Technical specification

A few lines tell the edges of the area and the number of rows and columns. The numbers follow, row by row. See the manual.

## Open questions and notes

GRASS GIS keeps its own maps in a different form, in several files. GDAL needs a separate plug-in for those.

## Sources

- Date: <https://en.wikipedia.org/wiki/GRASS_GIS>
- [gdal: `doc/source/drivers/raster/grass.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/grass.rst)
- [GRASS GIS: r.in.ascii](https://grass.osgeo.org/grass-stable/manuals/r.in.ascii.html)
- [GDAL: GRASS ASCII Grid](https://gdal.org/en/stable/drivers/raster/grassasciigrid.html)
