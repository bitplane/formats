---
id: erdas-lan-gis
name: "ERDAS LAN/GIS"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["gis", "lan"]
mime_types: []
platforms: []
developers: ["ERDAS Inc."]
first_released: "~1983"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "ERDAS LAN/GIS"
  pronom: ["fmt/195"]
  wikidata: []
  loc: []
  dexvert: ["erdasLANGIS"]
opened_by: "open tool"
status: researched
needs: ["date", "specification"]
---

# ERDAS LAN/GIS

ERDAS LAN and ERDAS GIS are raster image formats associated with the ERDAS v7.x geospatial software. These formats possibly represent the predecessor of [ERDAS Imagine IMG](../e/erdas-imagine-img.md).

See also [ERDAS](https://fileformats.archiveteam.org/wiki/ERDAS).

## How to recognise it

Extension `.lan` or `.gis`. TrID knows files that begin with `HEAD7`, for version 7.x; the ArchiveTeam wiki says that some begin with `HEAD`.

Names other tools give it: `ERDAS Image bitmap`.

## Versions and variants

Only the files of ERDAS 7.x were found. PRONOM: [fmt/195](https://pronom.nationalarchives.gov.uk/fmt/195).

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads 4-, 8- and 16-bit pixels and part of the map position |
| Image Alchemy (DOS) | used by dexvert |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GDAL: LAN](https://gdal.org/en/stable/drivers/raster/lan.html)

## Samples

- [dexvert samples: erdasLANGIS](https://sembiance.com/fileFormatSamples/image/erdasLANGIS/)

## Original software

None recorded yet.

## Related formats

- [GiS BasePac](../g/gis-basepac-embroidery.md): an embroidery format with the ending `.gis`; not related
- [ERDAS Imagine IMG](../e/erdas-imagine-img.md): seems to have replaced it

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ERDAS_LAN/GIS), CC0
- [gdal: `doc/source/drivers/raster/lan.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/lan.rst)
- [dexvert: `src/format/image/erdasLANGIS.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/erdasLANGIS.js)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (ERDAS Image bitmap (v7.x))
