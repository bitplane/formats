---
id: swedish-grid-maps-rik
name: "Swedish Grid Maps RIK"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["rik"]
mime_types: []
platforms: []
developers: ["Lantmäteriet"]
first_released: "~1995"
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

# Swedish Grid Maps RIK

Scanned maps of Sweden from Lantmäteriet, the Swedish mapping agency.

## How to recognise it

Version 3 files start with `RIK3`. Older ones have no signature; they start with the length of the map's name.

## Versions and variants

There are versions 1, 2 and 3. Each has a different header. Only version 3 has a signature.

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads versions 1, 2 and 3 with 8 bits per pixel; no writing |
| TRikPanel | a component for Delphi that shows the maps |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GDAL: RIK](https://gdal.org/en/stable/drivers/raster/rik.html)
- [GDAL: `rikdataset.cpp`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/frmts/rik/rikdataset.cpp): describes the layout
- [TRikPanel](https://sourceforge.net/projects/trikpanel/): where GDAL's authors got it from

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Low byte first. The order is: `RIK3` in version 3, the map's name, the header, the palette, the places of the blocks and the blocks. A text has its length in front (2 bytes).

| Header of versions 1 and 2 | Size |
| --- | ---: |
| not known | 2 |
| south, west, north, east | 8 each (decimal numbers) |
| scale | 4 |
| metres per pixel | 4 (decimal number) |
| only version 1: divisor for the metres per pixel | 4 |
| width and height of a block | 4 each |
| blocks across | 4 |
| only version 2: blocks down | 4 |
| bits per pixel, 8 | 1 |
| packing | 1 |

GDAL takes a file as version 1 if the south edge is below 4,000,000, and then adds fixed amounts to the edges. There, or if the number is 0, the blocks down follow from north minus south, rounded up.

In version 3 the header has four texts: two that GDAL doesn't use, north and west. Then come scale, metres per pixel, width and height of a block, blocks across and down (4 bytes each), bits per pixel, an unknown byte and the packing (1 each).

The palette has 256 colours of 3 bytes: red, green, blue. Then come the places of the blocks, 4 bytes each, row by row. In version 3 each is followed by a size of 4 bytes. A place of 0 means an empty block. With packing `00` there is no list, and the blocks follow one after the other.

| Packing | Block |
| --- | --- |
| `00`, `40` | plain, one byte per pixel |
| `01`, `41` | runs: a count minus 1, then the colour |
| `0B` | LZW |
| `0D` | zlib |

In the last two the bottom line comes first.

**LZW:** the first four bytes of a block are not used by GDAL. The lower 5 bits of the fifth are the most bits a code can have (up to 13), and its top bit says that there is a clear code, 256. Codes start at byte 5 with 9 bits, the lowest bits first. The first free code is 257, or 256 without a clear code. The codes get one bit longer when the last code added is 2 to the power of their length, minus 1. Codes are stored in groups of eight. When the length grows and after a clear code, the rest of the group is skipped. When the table is full, nothing more is added. There is no end code. Rows are filled up to a multiple of 4 pixels.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [gdal: `doc/source/drivers/raster/rik.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/rik.rst)
- [GDAL: `rikdataset.cpp`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/frmts/rik/rikdataset.cpp)
- <https://sourceforge.net/projects/trikpanel/>
