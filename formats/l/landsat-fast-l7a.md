---
id: landsat-fast-l7a
name: "Landsat FAST-L7A"
also_known_as: ["EOSAT Fast Format", "FAST"]
kinds: ["scientific or geospatial"]
extensions: ["fst"]
mime_types: []
platforms: []
developers: []
first_released: "1999"
date_basis: "sourced"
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

# Landsat FAST-L7A

A way of delivering satellite pictures as plain pixel files, one per colour band, with a text file that describes them. FAST-L7A is the kind used for Landsat 7. The EOSAT Fast Format revision C was used for the satellites IRS-1C and IRS-1D.

## How to recognise it

By the file names. Landsat 7 files are called `L7fppprrr_rrrYYYYMMDD_AAA.FST`, where the last part is `HPN`, `HRF` or `HTM` for a header file.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| EOSAT Fast Format, revision C | not found | Used for IRS-1C and IRS-1D | [GDAL](https://gdal.org/en/stable/drivers/raster/fast.html) |
| FAST-L7A | 1999, the year of Landsat 7 | Used for Landsat 7 | [GDAL](https://gdal.org/en/stable/drivers/raster/fast.html), [Wikipedia](https://en.wikipedia.org/wiki/Landsat_7) |

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads FAST-L7A and revision C. Open the header file, not the pixel files. SPOT files are not supported |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GDAL: FAST](https://gdal.org/en/stable/drivers/raster/fast.html)
- The Landsat 7 "Data Format Control Book" that GDAL cites was at NASA's `ltpwww.gsfc.nasa.gov`, which no longer exists

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

A scene is a set of files:

- Header files: plain ASCII text. The specification gives 4,608 bytes, but GDAL's source notes that some files differ. They hold the date, satellite, sensor, list of bands, file names, size in pixels and lines, bits per pixel, map projection and corner positions.
- One file per band: only pixels, no header.

Landsat 7 has three header files: the panchromatic band (`HPN`), six visible and infrared bands (`HRF`), and two thermal bands (`HTM`).

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Landsat_7>
- [gdal: `doc/source/drivers/raster/fast.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/fast.rst)
- [GDAL: `fastdataset.cpp`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/frmts/raw/fastdataset.cpp)
