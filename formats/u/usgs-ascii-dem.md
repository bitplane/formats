---
id: usgs-ascii-dem
name: "USGS ASCII DEM"
also_known_as: ["USGS DEM", "CDED"]
kinds: ["scientific or geospatial"]
extensions: ["dem"]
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

# USGS ASCII DEM

Heights of the land on a regular grid, for making maps. The United States Geological Survey (USGS) made the format, and Canada used it too.

## How to recognise it

There is no signature. The file is text, and begins with the name of the area. The extension is `.dem`, which other formats also use.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Circular 895-B | 1983 | The oldest description found | [USGS](https://pubs.usgs.gov/circ/1983/0895b/report.pdf) |
| Standards for Digital Elevation Models | 1992 to 1998 | Three parts, and changes in 1998 | [Wikipedia](https://en.wikipedia.org/wiki/USGS_DEM) |

Later USGS used another format, SDTS.

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads the most usual kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Circular 895-B, Digital Elevation Models](https://pubs.usgs.gov/circ/1983/0895b/report.pdf), Elassal and Caruso, USGS, 1983: with the layout
- [Standards for Digital Elevation Models, part 2](https://nationalmap.gov/standards/pdf/2DEM0198.PDF), USGS: the link did not lead to the document when tried
- [USGS ASCII DEM](https://gdal.org/drivers/raster/usgsdem.html), GDAL
- [Wikipedia: USGS DEM](https://en.wikipedia.org/wiki/USGS_DEM)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [DTED](../d/dted.md): heights for the same purpose, from the United States military

## Technical specification

The file is made of blocks of 1,024 letters, without line ends. There are three kinds:

- **A**, once at the start: the name, the way the map is drawn, the units, and the lowest and highest value
- **B**, one for each line of heights, from south to north; the lines go from west to east
- **C**, once at the end: how exact the values are

Numbers with a fraction are written as in the language Fortran, with `D` before the exponent.

## Open questions and notes

None recorded yet.

## Sources

- [gdal: `doc/source/drivers/raster/usgsdem.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/usgsdem.rst)
- Date: <https://pubs.usgs.gov/circ/1983/0895b/report.pdf>
- <https://en.wikipedia.org/wiki/USGS_DEM>
