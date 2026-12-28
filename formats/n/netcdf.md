---
id: netcdf
name: "netCDF"
also_known_as: ["Network Common Data Form"]
kinds: ["scientific or geospatial"]
extensions: ["nc", "cdf"]
mime_types: ["application/netcdf", "application/x-netcdf"]
platforms: []
developers: ["Unidata (UCAR)"]
first_released: "1990"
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

# netCDF

A container for tables of numbers with any number of dimensions, used for weather, climate and ocean data. It is not a picture format, but a table with two dimensions can be shown as a picture. Unidata, part of the American research organisation UCAR, looks after it.

## How to recognise it

| Kind | First bytes |
|---|---|
| Classic | `43 44 46 01` ("CDF" and 1) |
| 64-bit offset | `43 44 46 02` |
| 64-bit data (CDF-5) | `43 44 46 05` |
| netCDF-4 | `89 48 44 46 0D 0A 1A 0A`, the signature of [HDF5](../h/hdf5.md) |

The extension is `.nc`. `.cdf` was given up in 1994.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Classic | 1989 or 1990 | The first layout; still the default | [Library of Congress](https://www.loc.gov/preservation/digital/formats/fdd/fdd000330.shtml), [Wikipedia](https://en.wikipedia.org/wiki/NetCDF) |
| 64-bit offset | 2004 | Larger variables | [Library of Congress](https://www.loc.gov/preservation/digital/formats/fdd/fdd000330.shtml) |
| netCDF-4 | 2008 | An HDF5 file with some limits | [Library of Congress](https://www.loc.gov/preservation/digital/formats/fdd/fdd000330.shtml) |
| CDF-5 | not found | Sizes and new number types with 64 bits | [Unidata](https://docs.unidata.ucar.edu/netcdf-c/current/file_format_specifications.html) |

## What opens it

| Program | What it does |
|---|---|
| [netCDF libraries](https://www.unidata.ucar.edu/software/netcdf/) by Unidata | read and write all kinds; for C, C++, Fortran and Java |
| GDAL | reads and writes. Each table of numbers in the file is offered as a picture of its own |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [File format specifications](https://docs.unidata.ucar.edu/netcdf-c/current/file_format_specifications.html), Unidata
- [NetCDF-3](https://www.loc.gov/preservation/digital/formats/fdd/fdd000330.shtml) and [NetCDF-4](https://www.loc.gov/preservation/digital/formats/fdd/fdd000332.shtml), Library of Congress
- [GDAL's page on netCDF](https://gdal.org/en/stable/drivers/raster/netcdf.html)
- [Wikipedia: NetCDF](https://en.wikipedia.org/wiki/NetCDF)

## Samples

None recorded yet.

## Original software

- [netCDF libraries](https://www.unidata.ucar.edu/software/netcdf/), Unidata: the present versions, with source code

It was not opened for this page.

## Related formats

- [HDF5](../h/hdf5.md): netCDF-4 files are HDF5 files
- [Wolfram Computable Document Format](../w/wolfram-cdf.md) shares the ending `.cdf`

## Technical specification

A classic file has a header and then the numbers. The header lists the dimensions with their names and lengths, the notes (attributes), and the variables. For each variable it gives the dimensions, the kind of number and where the numbers begin. All numbers are big-endian.

One dimension may grow. Variables that use it are stored in records, one after another at the end of the file.

## Open questions and notes

- The Library of Congress says that the classic format has been in use since 1989. Wikipedia says that it was released in 1990.

## Sources

- Date: <https://en.wikipedia.org/wiki/NetCDF>
- [gdal: `doc/source/drivers/raster/netcdf.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/netcdf.rst)
- <https://docs.unidata.ucar.edu/netcdf-c/current/file_format_specifications.html>
- <https://www.loc.gov/preservation/digital/formats/fdd/fdd000330.shtml>
