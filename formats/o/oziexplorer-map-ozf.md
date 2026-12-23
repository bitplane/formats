---
id: oziexplorer-map-ozf
name: "OziExplorer map / OZF"
also_known_as: ["OZF2", "OZFX3"]
kinds: ["scientific or geospatial"]
extensions: ["ozf2", "ozf3", "map"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "~1997"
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

# OziExplorer map / OZF

Maps for OziExplorer, a program for navigation with GPS. The `.map` file is text and says where the map lies on the earth. The picture is in another file, which may be OziExplorer's own `.ozf2` or `.ozf3`.

## How to recognise it

A `.map` file begins with the text `OziExplorer Map Data File Version`. An `.ozf2` file begins with `78 77`, and an `.ozf3` file with `80 77`.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| OZF2 | | [GDAL 3.10](https://github.com/OSGeo/gdal/blob/release/3.10/frmts/ozi/ozidataset.cpp) |
| OZFX3 (`.ozf3`) | The headers are scrambled | [GDAL 3.10](https://github.com/OSGeo/gdal/blob/release/3.10/frmts/ozi/ozidataset.cpp) |
| 4 | not known; GDAL never read it | [GDAL](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/development/rfc/rfc108_driver_removal_3_11.rst) |

## What opens it

| Program | What it does |
|---|---|
| GDAL up to 3.10 | decodes OZF2 and OZFX3, but not version 4. Later versions do not have this reader |
| GDAL, all versions | reads the `.map` file, and the picture if GDAL knows its format |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Map file format](https://www.oziexplorer4.com/eng/help/map_file_format.html), OziExplorer: the text file
- [OziExplorer .MAP](https://gdal.org/drivers/raster/map.html), GDAL

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

The `.map` file has fixed lines: the title, the name of the picture, the way of drawing the earth on paper, and points with their place in the picture and on the earth.

From GDAL's source, an OZF file has up to 256 colours. The picture is cut into squares of 64×64 pixels, and each is packed with zlib. The rows in a square go from the bottom up. There are smaller copies for zooming out.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [gdal: `doc/source/development/rfc/rfc108_driver_removal_3_11.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/development/rfc/rfc108_driver_removal_3_11.rst)
- [GDAL 3.10: `ozidataset.cpp`](https://github.com/OSGeo/gdal/blob/release/3.10/frmts/ozi/ozidataset.cpp)
- <https://www.oziexplorer4.com/eng/help/map_file_format.html>
