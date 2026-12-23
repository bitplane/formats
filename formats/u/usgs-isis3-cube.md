---
id: usgs-isis3-cube
name: "USGS ISIS3 cube"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["cub"]
mime_types: []
platforms: []
developers: ["USGS Astrogeology Science Center"]
first_released: "2005"
date_basis: "sourced; the start of ISIS 3 according to USGS"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["versions", "samples"]
---

# USGS ISIS3 cube

Pictures of planets and moons from space probes, for ISIS 3, a program by the United States Geological Survey (USGS). A picture can have many layers, one for each colour of light, so it is called a cube.

## How to recognise it

The file begins with lines of text with the word `IsisCube`. The extension is `.cub`. The text can also be in a separate `.lbl` file.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| [ISIS](https://github.com/DOI-USGS/ISIS3) (C++) | the owner's own program |
| GDAL | reads, writes and changes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ISIS cube format](https://astrogeology.usgs.gov/docs/concepts/isis-fundamentals/cube-format/), USGS: the idea, not the bytes
- [Label dictionary](https://astrogeology.usgs.gov/docs/concepts/isis-fundamentals/label-dictionary/), USGS: the names in the text
- [ISIS history](https://astrogeology.usgs.gov/docs/concepts/history/isis-history/), USGS
- [ISIS3](https://gdal.org/drivers/raster/isis3.html), GDAL

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [ISIS2 cube](../u/usgs-isis2-cube.md): the older format
- [PDS](../p/pds.md) and [PDS4](../p/pds4.md): NASA's formats for space data

## Technical specification

The text gives the width (`Samples`), the height (`Lines`), the layers (`Bands`), the byte where the pixels begin, and their kind: 1 or 2 bytes, or floating point. It also gives a base and a multiplier, and the true value is the base plus the multiplier times the pixel. Some pixel values are kept for "no data" and for too dark or too bright. The pixels can also be in a separate GeoTIFF file.

## Open questions and notes

None recorded yet.

## Sources

- [gdal: `doc/source/drivers/raster/isis3.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/isis3.rst)
- Date: <https://astrogeology.usgs.gov/docs/concepts/history/isis-history/>
- <https://astrogeology.usgs.gov/docs/concepts/isis-fundamentals/cube-format/>
- [GDAL: `frmts/pds/isis3dataset.cpp`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/frmts/pds/isis3dataset.cpp)
