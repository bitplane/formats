---
id: gxf-grid-exchange-file
name: "GXF (Grid eXchange File)"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["gxf"]
mime_types: []
platforms: []
developers: ["Geosoft"]
first_released: "~1991"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "specification", "samples"]
---

# GXF (Grid eXchange File)

GXF (Grid eXchange File) is a text format for tables of measurements, such as gravity and magnetism over an area. It comes from Geosoft and is a standard in that field.

## How to recognise it

Extension `.gxf`. All 11 files that TrID saw begin with `#TITLE`. A video format also uses `.gxf`.

## Versions and variants

GDAL names one version, GXF-3.

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads GXF-3, with the position on the map; does not write |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GDAL: GXF driver](https://gdal.org/en/stable/drivers/raster/gxf.html)

## Samples

None recorded yet.

## Original software

None found yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [gdal: `doc/source/drivers/raster/gxf.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/gxf.rst)
- [GDAL: GXF driver](https://gdal.org/en/stable/drivers/raster/gxf.html)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Grid Exchange Format - ASCII)
