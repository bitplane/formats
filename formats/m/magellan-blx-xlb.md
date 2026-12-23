---
id: magellan-blx-xlb
name: "Magellan BLX / XLB"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["blx"]
mime_types: []
platforms: []
developers: ["Magellan"]
first_released: "<=2008"
date_basis: "sourced; the oldest open reader is from 2008"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "versions", "samples"]
---

# Magellan BLX / XLB

Height maps for Magellan GPS receivers. Each value is the height of one point of land.

## How to recognise it

Begins with `04 00 66 00` when little-endian, or `00 04 00 66` when big-endian. The extension is `.blx`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| [GDAL](https://github.com/OSGeo/gdal/blob/v3.10.0/doc/source/drivers/raster/blx.rst) up to 3.10 | reads and writes; the driver was removed in 3.11 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found from Magellan.

- [GDAL's page on BLX](https://github.com/OSGeo/gdal/blob/v3.10.0/doc/source/drivers/raster/blx.rst)
- [libblx source](https://github.com/OSGeo/gdal/blob/v3.10.0/frmts/blx/blx.c), by Henrik Johansson and Even Rouault

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From GDAL's source. The header is 102 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 + 2 | 4, and 102 (the size of the header) |
| 4 | 4 + 4 | width and height |
| 12 | 2 + 2 | width and height of a tile, 128 |
| 16 | 2 + 2 | number of tiles across and down |
| 20 | 8 + 8 | longitude and latitude of the corner |
| 36 | 8 + 8 | size of a pixel in degrees |
| 52 | 2 + 2 | lowest and highest value |
| 56 | 2 | height scale |
| 58 | 4 | size of the largest packed tile |

Heights are 16-bit whole numbers, and -32768 means "no data". Each tile is packed with a Huffman code and holds four smaller versions of itself. Positions use the WGS84 system.

## Open questions and notes

- The page name also mentions XLB. GDAL's page and source do not use that name.

## Sources

- <https://raw.githubusercontent.com/OSGeo/gdal/v3.10.0/frmts/blx/blxdataset.cpp>
- Date: [libblx source](https://github.com/OSGeo/gdal/blob/v3.10.0/frmts/blx/blx.c), copyright 2008
- <https://github.com/OSGeo/gdal/blob/v3.10.0/doc/source/drivers/raster/blx.rst>
- [GDAL 3.11 release notes](https://github.com/OSGeo/gdal/blob/v3.11.0/NEWS.md)
