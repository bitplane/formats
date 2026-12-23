---
id: usgs-lulc-composite-theme-grid
name: "USGS LULC Composite Theme Grid"
also_known_as: ["CTG"]
kinds: ["scientific or geospatial"]
extensions: []
mime_types: []
platforms: []
developers: ["United States Geological Survey"]
first_released: "<=1983"
date_basis: "sourced; the year of the oldest description found"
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

# USGS LULC Composite Theme Grid

Maps of how the land in the United States is used, such as for homes, fields or forest. The United States Geological Survey (USGS) made them. A cell of the grid is usually 200 metres wide.

## How to recognise it

There is no signature and no usual extension. The files are often called `grid_cell.gz`, `grid_cell1.gz` or `grid_cell2.gz`.

## Versions and variants

There is a text kind and a binary kind. Both are in the description from 1983.

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads the text kind, as six layers |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Land Use and Land Cover data, users guide 4](http://www.vterrain.org/Culture/LULC/Data_Users_Guide_4.html), USGS, 1986, second printing 1990 (HTML copy by Ben Discoe): with the layout
- [Circular 895-E](https://pubs.usgs.gov/circ/1983/0895e/report.pdf), USGS, 1983: an older description
- [CTG](https://gdal.org/drivers/raster/ctg.html), GDAL

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [USGS ASCII DEM](../u/usgs-ascii-dem.md): heights from the same office

## Technical specification

The text kind has lines of 80 letters. Five lines of header give the size, the width of a cell and the place on the map. Then comes one line for each cell, from north to south and west to east:

| Letters | Meaning |
|---|---|
| 1 to 3 | map zone |
| 4 to 19 | place on the map: east, then north |
| 21 to 30 | use of the land |
| 31 to 40 | state and county |
| 41 to 50 | area that drains into the same river |
| 51 to 60 | census area |
| 61 to 70 | land owned by the country |
| 71 to 80 | land owned by the state |

Cells with nothing in them are left out. In the binary kind each cell has 32 or 52 bytes.

## Open questions and notes

None recorded yet.

## Sources

- [gdal: `doc/source/drivers/raster/ctg.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/ctg.rst)
- Date: <https://pubs.usgs.gov/circ/1983/0895e/report.pdf>
- <http://www.vterrain.org/Culture/LULC/Data_Users_Guide_4.html>
- [GDAL: `frmts/ctg/ctgdataset.cpp`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/frmts/ctg/ctgdataset.cpp)
