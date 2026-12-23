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

Low byte first. The map name comes first, then the header, the palette, the places of the blocks and the blocks. The header gives the edges of the map, its scale and the size and number of blocks. A block can be stored in four ways: as it is, as runs (length minus one, then the colour), with LZW as in GIF but with codes of up to 13 bits, or with zlib. In the last two, the bottom line comes first.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [gdal: `doc/source/drivers/raster/rik.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/rik.rst)
- [GDAL: `rikdataset.cpp`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/frmts/rik/rikdataset.cpp)
- <https://sourceforge.net/projects/trikpanel/>
