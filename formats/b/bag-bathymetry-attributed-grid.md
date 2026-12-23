---
id: bag-bathymetry-attributed-grid
name: "BAG (Bathymetry Attributed Grid)"
also_known_as: ["Bathymetric Attributed Grid", "BAG"]
kinds: ["scientific or geospatial"]
extensions: ["bag"]
mime_types: []
platforms: []
developers: ["Open Navigation Surface Working Group"]
first_released: "2006"
date_basis: "sourced"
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

# BAG (Bathymetry Attributed Grid)

A map of the sea floor: a grid of depths, a second grid that says how sure each depth is, and notes on how they were made. Hydrographic offices and survey companies use it to pass data between programs.

## How to recognise it

The file is an HDF5 file and starts `89 48 44 46 0D 0A 1A 0A`. The names inside, starting with `BAG_root`, tell it apart. The extension is `.bag`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1.0.0 | 8 April 2006 | First stable version | [Wikipedia](https://en.wikipedia.org/wiki/Bathymetric_attributed_grid) |
| 1.1.0 | not found | Extra grids can be added | [BAG documentation](https://bag.readthedocs.io/en/master/fsd/FSD-BAGStructure.html) |
| 1.6.0 | not found | Grids with parts in different detail | as above |
| 2.0.1 | 1 December 2022 | The version now described | [BAG documentation](https://bag.readthedocs.io/en/master/fsd/index.html); Wikipedia says 1 November |

## What opens it

| Program | What it does |
|---|---|
| GDAL | decodes the picture: heights and their uncertainty |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [BAG Format Specification Document](https://bag.readthedocs.io/en/master/fsd/index.html)
- [GDAL: BAG](https://gdal.org/drivers/raster/bag.html)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [HDF5](../h/hdf5.md): the container

## Technical specification

From the specification. The file has a version text, a description in XML, the grid of depths, the grid of uncertainties, and a list of the depths that a person changed by hand. Each is an HDF5 dataset. A digital signature is added after the end of the HDF5 part.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Bathymetric_attributed_grid>
- [gdal: `doc/source/drivers/raster/bag.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/bag.rst)
- [BAG Format Specification Document](https://bag.readthedocs.io/en/master/fsd/index.html)
