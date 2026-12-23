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
status: draft
needs: ["date", "versions", "specification"]
---

# ERDAS LAN/GIS

ERDAS LAN and ERDAS GIS are raster image formats associated with the ERDAS v7.x geospatial software. These formats possibly represent the predecessor of [ERDAS Imagine IMG](../e/erdas-imagine-img.md).

See also [ERDAS](https://fileformats.archiveteam.org/wiki/ERDAS).

## How to recognise it

More research is needed, but some files begin with ASCII "`HEAD`".

Names other tools give it: `ERDAS Image bitmap`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| ERDAS IMAGINE Gray-scale Bitmap Image | not given | [fmt/195](https://pronom.nationalarchives.gov.uk/fmt/195) |

## What opens it

| Program | What it does |
|---|---|
| GDAL | decodes the picture: 4-, 8- and 16-bit pixels |
| imageAlchemy (run by dexvert, dos) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [GDAL](http://www.gdal.org/)
- [Image Alchemy](https://fileformats.archiveteam.org/wiki/Image_Alchemy)

## Documentation

### More links

- [GDAL info about Erdas 7.x .LAN and .GIS](http://www.gdal.org/frmt_various.html#LAN)
- [Erdas Imagine](https://en.wikipedia.org/wiki/Erdas_Imagine) - Also has information about ERDAS 7.x

## Samples

- [dexvert samples: erdasLANGIS](https://sembiance.com/fileFormatSamples/image/erdasLANGIS/)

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
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ERDAS_LAN/GIS), CC0
- [gdal: `doc/source/drivers/raster/lan.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/lan.rst)
- [dexvert: `src/format/image/erdasLANGIS.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/erdasLANGIS.js)
