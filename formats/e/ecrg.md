---
id: ecrg
name: "ECRG"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["ntf"]
mime_types: []
platforms: []
developers: []
first_released: "~2010"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "specification"]
---

# ECRG

ECRG (Enhanced Compressed Raster Graphic) is a US military format for scanned maps. A map is a set of frames, each an NITF file, with a contents list in `TOC.xml`.

## How to recognise it

The frames are NITF files; the set has a file named `TOC.xml`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads the set through `TOC.xml`, joining the frames; reads single frames as NITF; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [MIL-PRF-32283](http://www.everyspec.com/MIL-PRF/MIL-PRF+%28030000+-+79999%29/MIL-PRF-32283_26022/), the specification (address from GDAL, not opened)
- [GDAL: ECRGTOC](https://gdal.org/en/stable/drivers/raster/ecrgtoc.html)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [gdal: `doc/source/drivers/raster/ecrgtoc.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/ecrgtoc.rst)
- [GDAL: ECRGTOC](https://gdal.org/en/stable/drivers/raster/ecrgtoc.html)
