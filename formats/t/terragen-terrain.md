---
id: terragen-terrain
name: "Terragen terrain"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["ter"]
mime_types: []
platforms: []
developers: ["Planetside Software"]
first_released: "~1998"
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

# Terragen terrain

A map of heights for Terragen, a program that makes pictures of landscapes.

## How to recognise it

Files start with `TERRAGENTERRAIN` and a space.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Terragen .TER Format](https://docs.planetside.co.uk/wiki/Terragen_.TER_Format): by the makers
- [tgter](https://github.com/mfairclough/tgter): a C++ reader by the author of Terragen
- [GDAL: Terragen](https://gdal.org/en/stable/drivers/raster/terragen.html)

## Samples

None recorded yet.

## Original software

- Terragen, for Windows and Mac OS X, by Planetside Software

## Related formats

None known.

## Technical specification

Low byte first. After the signature come blocks that start with four letters. They have no length field. `SIZE` gives the shortest side minus one. `XPTS` and `YPTS` give the sides when they differ. `SCAL` gives metres per unit, and 30 is the default. `ALTW` holds the heights as 16-bit numbers, after a scale and a base height. `EOF ` ends the file.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [gdal: `doc/source/drivers/raster/terragen.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/terragen.rst)
- <https://docs.planetside.co.uk/wiki/Terragen_.TER_Format>
