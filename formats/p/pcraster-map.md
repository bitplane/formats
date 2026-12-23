---
id: pcraster-map
name: "PCRaster map"
also_known_as: ["CSF"]
kinds: ["scientific or geospatial"]
extensions: ["map"]
mime_types: []
platforms: []
developers: ["Utrecht University"]
first_released: "~1991"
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

# PCRaster map

The map file of PCRaster, a modelling system for hydrology, ecology and geography from Utrecht University. Each file holds one grid of values, such as heights or soil types.

## How to recognise it

Begins with the text `RUU CROSS SYSTEM MAP FORMAT`. The usual extension is `.map`, but the software doesn't insist on one.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| 1 | cells could be wider than they were tall | comments in [gdal: `frmts/pcraster/libcsf/csf.h`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/frmts/pcraster/libcsf/csf.h#L102) |
| 2 | cells must be square; the grid can be rotated | same |

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads all types of map; writes 8-bit, 32-bit whole number and 32-bit floating point values, depending on the kind of map; uses PCRaster's own library |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://gdal.org/drivers/raster/pcraster.html>
- [PCRaster `rasterformat` library](https://github.com/pcraster/rasterformat): the owner's source code

## Samples

None recorded yet.

## Original software

- [PCRaster](https://pcraster.geo.uu.nl/), still developed

## Related formats

None recorded yet.

## Technical specification

A 64-byte main header holds the signature, version, position of the attribute table and a byte order mark. A second header holds the kind of values (yes/no, classes, ranks, scalar, direction or drainage), how each cell is stored, the lowest and highest value, the position, size and angle of the grid. The cells start at byte 256, uncompressed.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [gdal: `doc/source/drivers/raster/pcraster.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/pcraster.rst)
- [gdal: `frmts/pcraster/libcsf/csfimpl.h`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/frmts/pcraster/libcsf/csfimpl.h#L27)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (PCRaster map)
