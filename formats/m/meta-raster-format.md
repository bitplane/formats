---
id: meta-raster-format
name: "Meta Raster Format (NASA MRF)"
also_known_as: ["MRF"]
kinds: ["scientific or geospatial"]
extensions: ["mrf"]
mime_types: []
platforms: []
developers: ["NASA Jet Propulsion Laboratory", "Esri"]
first_released: "~2014"
date_basis: "estimate, with a sourced limit of <=2014"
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

# Meta Raster Format (NASA MRF)

A format for very large maps and satellite pictures, cut into tiles. It was made at NASA's Jet Propulsion Laboratory for fast access over the web. A map takes three files: a description, an index and the tiles.

## How to recognise it

The description (`.mrf`) is a short XML text that begins with `<MRF_META>`. The index ends in `.idx`. The file with the tiles is named after what is in it, such as `.ppg` for PNG or `.pjg` for JPEG.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads and writes; its own source is the original program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [MRF User Guide](https://github.com/nasa-gibs/mrf/blob/bc288babdd11a0a75dbcbb9e9f7fb9fcde8d010b/doc/MUG.md)
- [GDAL: MRF](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/marfa.rst)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [PNG](../p/png.md), [JPEG](../j/jpeg.md) and [LERC](../l/lerc.md): ways to pack the tiles

## Technical specification

- **Description:** XML with the size of the map, the size of the tiles, the kind of numbers and the packing.
- **Index:** one record of 16 bytes per tile, with its place and length in the tile file, 8 bytes each, high byte first. The records are in order, row by row from the top left. If the bands of a picture are kept in tiles of their own, the tiles of one place come one after another. The records of the smaller copies follow, the largest copy first.
- **Tiles:** packed one by one, in any order. New tiles are only ever added at the end.

Tiles can be plain or packed with PNG, JPEG, DEFLATE, ZSTD, TIFF, LERC or QB3. Smaller copies of the map for zooming out are kept in the same files.

## Open questions and notes

- GDAL's page links to a document called "MRF Specification", but it is no longer there.

## Sources

- Date: <https://github.com/nasa-gibs/mrf>
- [gdal: `doc/source/drivers/raster/marfa.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/marfa.rst)
- [MRF User Guide](https://github.com/nasa-gibs/mrf/blob/bc288babdd11a0a75dbcbb9e9f7fb9fcde8d010b/doc/MUG.md)
- [GDAL: `marfa.h`](https://github.com/OSGeo/gdal/blob/a1e278996dbbbde68a10b6aaf9443b329c95d91c/frmts/mrf/marfa.h)
