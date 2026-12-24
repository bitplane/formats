---
id: magellan-blx
name: "Magellan BLX"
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

# Magellan BLX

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

Heights are 16-bit whole numbers, and -32768 means "no data". Each tile is packed with a Huffman code and holds smaller versions of itself. Positions use the WGS84 system. The latitude and the height of a pixel are stored with the opposite sign.

After the header comes a list with 8 bytes for each tile, row by row: the place in the file (4 bytes), the size after the Huffman code is undone (2) and the size in the file (2). A first size of 0 means a tile without data.

### A tile

**Huffman code**: a fixed table of 257 codes with 2 to 13 bits, highest bit first. It is in [GDAL's source](https://github.com/OSGeo/gdal/blob/35a44cc570cdf4dbd55611e4bd61da76e56bc221/frmts/blx/blx.c) as `table2`. Code number 256 ends the data.

**Parts**: there are 5 levels, whose parts are 64, 32, 16, 8 and 4 values wide and high. Each level has parts 1, 2 and 3. First comes a description for each part, from level 64 to level 4: a byte n, and if it isn't 0, a list of n − 1 values and the length of the part, 2 bytes each. These always have the low byte first. Then come the parts in the same order:

- with n = 0, all values in 2 bytes each
- otherwise, bytes. A byte v below n − 1 stands for value v of the list, counted from 0. A higher one stands for 256 − v zeros. Part 1 of a level is stored column by column in this case.

At the end comes part 0 of level 4, 16 values of 2 bytes.

**Unpacking a level**: join parts 0 and 1 along the rows, then parts 2 and 3 in the same way, and then the two results along the columns. This gives a square of twice the size, which is part 0 of the next level. To join a list b (from part 0 or 2, or the first result) with a list e of the same length n, first work out d, from the end to the start:

- d[n−1] = e[n−1] + ((b[n−2] − b[n−1] − 1) >> 2)
- d[j] = e[j] + ((b[j] + 2 × (b[j−1] − d[j+1]) − 3 × b[j+1] + 1) >> 3)
- d[0] = e[0] + ((b[0] − b[1] + 1) >> 2)

Then value 2j is b[j] + ((d[j] + 1) >> 1), and value 2j + 1 is value 2j − d[j].

**Corrections**: for the full size, one signed byte a follows, and then entries of 3 bytes: a step (2 bytes, low byte first) and a signed byte v. The step is added to the place in the tile, which starts at 0 and counts along the rows. To the height there, add v ÷ 2 + a if v is even, or (v − 1) ÷ 2 − a if it is odd.

At last every height is multiplied by the height scale.

## Open questions and notes

- Lists of formats also name the extension `.xlb`. GDAL's page and source do not use it.

## Sources

- <https://raw.githubusercontent.com/OSGeo/gdal/v3.10.0/frmts/blx/blxdataset.cpp>
- Date: [libblx source](https://github.com/OSGeo/gdal/blob/v3.10.0/frmts/blx/blx.c), copyright 2008
- <https://github.com/OSGeo/gdal/blob/v3.10.0/doc/source/drivers/raster/blx.rst>
- [GDAL 3.11 release notes](https://github.com/OSGeo/gdal/blob/v3.11.0/NEWS.md)
