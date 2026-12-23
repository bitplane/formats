---
id: zarr
name: "Zarr"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["zarr"]
mime_types: []
platforms: []
developers: ["Zarr developers"]
first_released: "2015"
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

# Zarr

A folder of files that holds very large grids of numbers, such as satellite, weather or microscope pictures. Alistair Miles made the first version in 2015.

## How to recognise it

A folder, often named `.zarr`. Version 2 has files called `.zarray` and `.zgroup` inside, and version 3 has `zarr.json`.

## Versions and variants

| Version | What changed |
|---|---|
| 1 | one grid for each folder |
| [2](https://zarr-specs.readthedocs.io/en/latest/v2/v2.0.html) | several grids in groups |
| [3](https://zarr-specs.readthedocs.io/en/latest/v3/core/index.html) | accepted in May 2023; can be extended with new kinds of data and packing |

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads and writes versions 2 and 3; some ways of packing need extra libraries |
| zarr-python | reads and writes; the first library |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Version 2 specification](https://zarr-specs.readthedocs.io/en/latest/v2/v2.0.html)
- [Version 3 specification](https://zarr-specs.readthedocs.io/en/latest/v3/core/index.html)
- [GDAL: Zarr](https://gdal.org/en/stable/drivers/raster/zarr.html)

## Samples

None recorded yet.

## Original software

- [zarr-python](https://github.com/zarr-developers/zarr-python), free software

## Related formats

- [OME-Zarr](../o/ome-zarr-ngff.md): microscope pictures in Zarr
- [HDF5](../h/hdf5.md) and [TileDB](../t/tiledb-raster.md): other formats for large grids

## Technical specification

Each grid is cut into blocks of the same size ("chunks"), and each block is a file of its own. A small JSON file describes the grid: its size, the size of the blocks, the kind of numbers and the packing. The files can also be kept in online storage or in one ZIP file.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Zarr_(data_format)>
- [gdal: `doc/source/drivers/raster/zarr.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/zarr.rst)
- <https://zarr-specs.readthedocs.io/en/latest/v3/core/index.html>
- <https://zarr-specs.readthedocs.io/en/latest/v2/v2.0.html>
- <https://gdal.org/en/stable/drivers/raster/zarr.html>
