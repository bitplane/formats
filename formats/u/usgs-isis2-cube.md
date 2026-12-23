---
id: usgs-isis2-cube
name: "USGS ISIS2 cube"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["cub", "qub"]
mime_types: []
platforms: ["Unix"]
developers: ["USGS Astrogeology Science Center"]
first_released: "1992"
date_basis: "sourced"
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

# USGS ISIS2 cube

Pictures of planets and moons from space probes, for ISIS 2, a program by the United States Geological Survey (USGS). A picture can have many layers, one for each colour of light, so it is called a cube.

## How to recognise it

The file begins with lines of text. GDAL looks for `^QUBE` there. The extensions are `.cub` and `.qub`. The text can also be in a separate `.lbl` file.

## Versions and variants

ISIS 2 was in use from 1992 to 2005.

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads most kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ISIS history](https://astrogeology.usgs.gov/docs/concepts/history/isis-history/), USGS
- [ISIS2](https://gdal.org/drivers/raster/isis2.html), GDAL

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [PDS](../p/pds.md): NASA's format for space data, with the same kind of text at the start
- [ISIS3 cube](../u/usgs-isis3-cube.md): the later format

## Technical specification

From GDAL's source. The text is made of names and values. `^QUBE` says where the pixels begin, or in which file they are. The pixels are not packed. They can be stored layer by layer, row by row, or with all layers of a pixel together.

## Open questions and notes

- Wikipedia gives 1989 for the start of the program; USGS gives 1992.

## Sources

- [gdal: `doc/source/drivers/raster/isis2.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/isis2.rst)
- Date: <https://astrogeology.usgs.gov/docs/concepts/history/isis-history/>
- [GDAL: `frmts/pds/isis2dataset.cpp`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/frmts/pds/isis2dataset.cpp)
