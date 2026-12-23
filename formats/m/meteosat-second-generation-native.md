---
id: meteosat-second-generation-native
name: "Meteosat Second Generation native"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["nat"]
mime_types: []
platforms: []
developers: ["EUMETSAT"]
first_released: "~2003"
date_basis: "sourced; the satellites came into service in 2003 or 2004"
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

# Meteosat Second Generation native

Pictures from the European weather satellites of the Meteosat Second Generation, as EUMETSAT's archive hands them out. A file has up to 12 bands with 10 bits per pixel. One of them is a sharper band in visible light.

## How to recognise it

Begins with the text `FormatName                  : NATIVE`. The extension is `.nat`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads all bands. `HRV:` in front of the file name gives the sharp band, and `RAD:` gives measured brightness in place of raw numbers |

This comes from the tool's own source, documentation or format list. No files have been opened to test it. GDAL's own page warns that its map positions may not be exact.

## Documentation

No public description by EUMETSAT was found. GDAL's source names a document called "MSG native format 1.5".

- [GDAL: MSGN](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/msgn.rst)
- [Meteosat on Wikipedia](https://en.wikipedia.org/wiki/Meteosat)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From GDAL's source. The file begins with two headers in plain text. Each line is 80 characters: a name of 30, then a value of 50. They give the format, the date, the size of the file, which bands are inside and which part of the Earth was chosen. After them come binary headers and the rows of pixels.

## Open questions and notes

None recorded yet.

## Sources

- [gdal: `doc/source/drivers/raster/msgn.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/msgn.rst)
- Date: <https://en.wikipedia.org/wiki/Meteosat>
- [gdal: `frmts/msgn/msg_basic_types.h`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/frmts/msgn/msg_basic_types.h)
- [gdal: `frmts/msgn/msgndataset.cpp`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/frmts/msgn/msgndataset.cpp)
