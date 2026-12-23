---
id: r-raster-package-grid
name: "R \"raster\" package grid"
also_known_as: ["rasterfile"]
kinds: ["scientific or geospatial"]
extensions: ["grd", "gri"]
mime_types: []
platforms: []
developers: []
first_released: "<=2010"
date_basis: "sourced; the oldest version of the package on CRAN"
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

# R "raster" package grid

Maps and other values on a grid, from `raster`, a package for the statistics language R. There are two files: a text file with the description (`.grd`), and the numbers (`.gri`).

## How to recognise it

The `.grd` file is text with parts in square brackets, such as `[general]` and `[georeference]`. A `.gri` file with the same name is next to it. Surfer also uses `.grd`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| [raster](https://cran.r-project.org/web/packages/raster/index.html) (R) | the owner's own; reads and writes |
| GDAL | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The "rasterfile" format](https://rspatial.org/raster/pkg/appendix2.html), R Spatial: the authors' own description
- [RRASTER](https://gdal.org/drivers/raster/rraster.html), GDAL

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- Surfer, a program for maps, also uses the extension `.grd` for its grids

## Technical specification

The text file has these parts:

| Part | What it says |
|---|---|
| `general` | the program and the date |
| `georeference` | rows, columns, and where the grid lies on the earth |
| `data` | the kind of number, the byte order, and the order of layers |
| `legend`, `description` | colours and names |

The other file has only the numbers, not packed.

## Open questions and notes

None recorded yet.

## Sources

- [gdal: `doc/source/drivers/raster/rraster.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/rraster.rst)
- Date: <https://cran.r-project.org/src/contrib/Archive/raster/>
- <https://rspatial.org/raster/pkg/appendix2.html>
