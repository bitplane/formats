---
id: generic-tagged-arrays
name: "Generic Tagged Arrays (GTA)"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["gta"]
mime_types: []
platforms: []
developers: []
first_released: "~2010"
date_basis: "estimate, with a sourced limit of <=2011"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "specification", "samples"]
---

# Generic Tagged Arrays (GTA)

GTA is a format for large tables of numbers of any kind, including pictures and measurements. Each number, row and table can have notes attached.

## How to recognise it

Extension `.gta`.

## Versions and variants

None were found for the file. The library's latest version is 1.2.1, from 2019.

## What opens it

| Program | What it does |
|---|---|
| libgta (C, C++) and gtatool | the makers' own library and tool: read and write, and convert to other formats |
| GDAL | reads and writes, when built with libgta |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GTA website](https://marlam.de/gta/)
- [GDAL: GTA driver](https://gdal.org/en/stable/drivers/raster/gta.html)

## Samples

None recorded yet.

## Original software

- [libgta and gtatool](https://marlam.de/gta/download/), source code

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: [gdal: `NEWS-1.x.md`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/NEWS-1.x.md) (GDAL 1.9.0 adds the GTA driver)
- [gdal: `doc/source/drivers/raster/gta.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/gta.rst)
- [GTA website](https://marlam.de/gta/)
