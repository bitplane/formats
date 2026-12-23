---
id: ceos-sar-image-product
name: "CEOS SAR / image product"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["dat"]
mime_types: []
platforms: []
developers: ["Committee on Earth Observation Satellites"]
first_released: "~1984"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "versions", "specification", "samples"]
---

# CEOS SAR / image product

Pictures from satellites with radar or cameras, in a form agreed by a committee of space agencies (CEOS). It was used for ERS, JERS-1, Radarsat, PALSAR and Spot.

## How to recognise it

Not found. A product is a set of files; the picture is in one of them, and the others describe it.

## Versions and variants

No list of versions was found. Each agency has its own variant.

## What opens it

| Program | What it does |
|---|---|
| GDAL, driver CEOS | reads pictures from Spot Image with 8 bits; no position data |
| GDAL, driver SAR_CEOS | reads radar pictures from Radarsat, JERS-1, ERS and PALSAR, with position data; other products may fail |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GDAL: CEOS](https://gdal.org/drivers/raster/ceos.html)
- [GDAL: SAR_CEOS](https://gdal.org/drivers/raster/sar_ceos.html)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None found yet.

## Technical specification

Not written yet.

## Open questions and notes

- The committee itself dates from September 1984, by [Wikipedia](https://en.wikipedia.org/wiki/Committee_on_Earth_Observation_Satellites). The tape format behind this one may be older.

## Sources

- Date: no source
- [gdal: `doc/source/drivers/raster/sar_ceos.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/sar_ceos.rst)
