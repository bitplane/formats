---
id: idrisi-raster
name: "Idrisi raster"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["rst", "img"]
mime_types: []
platforms: []
developers: ["Clark Labs"]
first_released: "1987"
date_basis: "sourced limit: the year of the first version of the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Idrisi raster

The raster format of Idrisi, a map program by Clark University in the USA. The program is now called TerrSet. Each number is one square on the map.

## How to recognise it

Extension `.rst`, with a text file `.rdc` of the same name. There is no signature.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads and writes |
| Idrisi, TerrSet | original program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GDAL: Idrisi](https://gdal.org/en/stable/drivers/raster/idrisi.html)

## Samples

None recorded yet.

## Original software

- Idrisi and TerrSet, by Clark Labs, Windows; no copy was looked for

## Related formats

None recorded yet.

## Technical specification

From GDAL: plain numbers with no header. They are 8-bit or 16-bit whole numbers, or 32-bit fractions. True colour pictures have 3 bytes per pixel, in the order blue, green, red. The `.rdc` text file describes the picture, and `.smp` has the colours.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/TerrSet>
- [gdal: `doc/source/drivers/raster/idrisi.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/idrisi.rst)
- [GDAL: Idrisi](https://gdal.org/en/stable/drivers/raster/idrisi.html)
