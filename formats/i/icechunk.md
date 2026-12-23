---
id: icechunk
name: "Icechunk"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: []
mime_types: []
platforms: []
developers: ["Earthmover"]
first_released: "~2024"
date_basis: "estimate, with a sourced limit of >=2024"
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

# Icechunk

Icechunk is a way to store large tables of scientific data, and every change made to them, as many small files. It builds on Zarr. It is not a picture until a program shows the numbers as colours.

## How to recognise it

Icechunk is a folder with many files, not one file.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| 1 | | Icechunk specification |
| 2 | see the specification | Icechunk specification |
| 2.1 | newest; used from program version 2.1.0 | Icechunk specification |

## What opens it

| Program | What it does |
|---|---|
| [Icechunk](https://github.com/earth-mover/icechunk) (Rust, Python) | reads and writes |
| GDAL | reads versions 1 and 2 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Icechunk specification](https://icechunk.io/en/latest/reference/spec-v2-1/)

## Samples

None recorded yet.

## Original software

- [Icechunk](https://github.com/earth-mover/icechunk), open source

## Related formats

None recorded yet.

## Technical specification

From the specification: snapshot files say what the data looked like at one moment. Manifest files list where each block of numbers is. The blocks themselves are in further files.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://github.com/earth-mover/icechunk>
- [gdal: `doc/source/drivers/raster/icechunk.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/icechunk.rst)
- [Icechunk specification](https://icechunk.io/en/latest/reference/spec-v2-1/)
