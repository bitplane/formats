---
id: avhrr-noaa-level-1b
name: "AVHRR NOAA Level 1b"
also_known_as: ["NOAA L1B"]
kinds: ["scientific or geospatial"]
extensions: ["l1b"]
mime_types: []
platforms: []
developers: ["NOAA"]
first_released: "~1978"
date_basis: "unsourced estimate"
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

# AVHRR NOAA Level 1b

Raw pictures of the Earth from the AVHRR instrument on NOAA's weather satellites, with the data needed to correct them and to place them on a map.

## How to recognise it

Not found. GDAL works it out from several values in the header.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| NOAA-9 to NOAA-14 | not found | Positions stored in 1/128 of a degree | [GDAL](https://gdal.org/drivers/raster/l1b.html) |
| NOAA-15 to NOAA-17 | not found | A newer header; positions in 1/10,000 of a degree; six channels, of which five are sent | as above |

## What opens it

| Program | What it does |
|---|---|
| GDAL | decodes the picture: the AVHRR instrument of NOAA-9 to NOAA-17 only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GDAL: L1B](https://gdal.org/drivers/raster/l1b.html)
- [GDAL: `l1bdataset.cpp`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/frmts/l1b/l1bdataset.cpp), the source of the reader

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [AVHRR SST image](../a/avhrr-sst-image.md): a picture made from the same instrument's data

## Technical specification

From GDAL's text and source. A file may start with a 122-byte header from the archive, with the name of the data and of the receiving station. The satellite's own header follows, then one record for each line. A record has the values of all channels and 51 points with latitude and longitude. There are files in full detail (1 km) and in reduced detail (4 km).

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [gdal: `doc/source/drivers/raster/l1b.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/l1b.rst)
- [GDAL: `l1bdataset.cpp`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/frmts/l1b/l1bdataset.cpp)
