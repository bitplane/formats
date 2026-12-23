---
id: iho-s-102-bathymetric-surface
name: "IHO S-102 bathymetric surface"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["h5"]
mime_types: []
platforms: []
developers: ["International Hydrographic Organization"]
first_released: "~2012"
date_basis: "unsourced estimate"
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

# IHO S-102 bathymetric surface

S-102 is a standard for sea-depth maps, by the International Hydrographic Organization. The file is an [HDF5](../h/hdf5.md) file with a depth and an uncertainty for each square of the map.

## How to recognise it

Extension `.h5`. It begins like any [HDF5](../h/hdf5.md) file.

## Versions and variants

GDAL reads versions 2.1, 2.2 and 3.0.

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads versions 2.1 to 3.0; writes 3.0 since GDAL 3.13 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GDAL: S-102](https://gdal.org/en/stable/drivers/raster/s102.html)

## Samples

None recorded yet.

## Original software

- [GDAL](https://gdal.org/), open source; writes the format

## Related formats

- [HDF5](../h/hdf5.md): the container

## Technical specification

Two tables in an HDF5 file: depth and uncertainty. The first line of the table is the southern edge of the map (GDAL).

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [gdal: `doc/source/drivers/raster/s102.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/s102.rst)
- [GDAL: S-102](https://gdal.org/en/stable/drivers/raster/s102.html)
