---
id: leveller-heightfield
name: "Leveller heightfield"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["ter", "hf"]
mime_types: []
platforms: ["Windows"]
developers: ["Daylon Graphics"]
first_released: "<=2001"
date_basis: "sourced limit: the readme of the demo of Leveller 2.0 is dated 4 April 2001"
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

# Leveller heightfield

A height map from Leveller, a terrain editor by Daylon Graphics. Each value is the height of one point of land. The extension `.ter` is also used by [Terragen](../t/terragen-terrain.md), another terrain program, for a different file.

## How to recognise it

Begins with `trrn`, then one byte with the version number.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 4 and 5 | not found | Heights as fixed-point numbers | [GDAL](https://gdal.org/en/stable/drivers/raster/leveller.html) |
| 6 | not found | Heights as floating-point numbers | [GDAL](https://gdal.org/en/stable/drivers/raster/leveller.html) |
| 7 | not found | Real-world map position; came with Leveller 2.6 | [GDAL source](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/frmts/leveller/levellerdataset.cpp) |
| 8 to 12 | not found | Not found | [GDAL](https://gdal.org/en/stable/drivers/raster/leveller.html) |

## What opens it

| Program | What it does |
|---|---|
| Leveller | the maker's own program |
| GDAL | reads versions 4 to 12, writes version 7. The driver was written by Daylon Graphics |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GDAL: Leveller](https://gdal.org/en/stable/drivers/raster/leveller.html)
- GDAL says the Leveller SDK from [Daylon Graphics](https://www.daylongraphics.com/) documents the format. It was not found on the site.

## Samples

None recorded yet.

## Original software

- [Leveller 2.0 demo](https://archive.org/details/Daylon-Leveller-2-demo), 2001 (`lev20demo.zip`)
- [Leveller 2.5 demo](https://archive.org/details/Daylon-Leveller-2.5-demo), 2005 (`lev25demo.zip`)

Neither of them was opened for this page. Their lists of files show no heightfield.

## Related formats

- [Terragen terrain](../t/terragen-terrain.md): same extension, different file

## Technical specification

From GDAL's source. After `trrn` and the version byte, the file is a list of named items. Each has a one-byte name length, the name, a 4-byte data length (little-endian), and the data. The main ones:

- `hf_w`, `hf_b`: width and depth in points
- `hf_worldspacing`: distance between points
- `coordsys_...`: map projection and units, from version 7
- `hf_data`: the heights, 32 bits each, top row first

## Open questions and notes

None recorded yet.

## Sources

- Date: [Leveller 2.0 demo](https://archive.org/details/Daylon-Leveller-2-demo), the date of its readme
- [gdal: `doc/source/drivers/raster/leveller.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/leveller.rst)
- [GDAL: `levellerdataset.cpp`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/frmts/leveller/levellerdataset.cpp)
