---
id: erdas-imagine-img
name: "ERDAS Imagine IMG"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["img", "ige"]
mime_types: []
platforms: []
developers: []
first_released: "~1992"
date_basis: "sourced"
registry_ids:
  just_solve: "ERDAS Imagine IMG"
  pronom: ["fmt/1215"]
  wikidata: []
  loc: ["fdd000420"]
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["versions", "samples"]
---

# ERDAS Imagine IMG

ERDAS Imagine IMG (or ERDAS Imagine image, etc.) is a raster image format associated with the ERDAS Imagine geospatial software. It is apparently the successor to [ERDAS LAN/GIS](../e/erdas-lan-gis.md).

See also [ERDAS](https://fileformats.archiveteam.org/wiki/ERDAS).

## How to recognise it

Not recorded yet.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Reduced Resolution Dataset | not given | [fmt/1215](https://pronom.nationalarchives.gov.uk/fmt/1215) |

## What opens it

| Program | What it does |
|---|---|
| GDAL | decodes the picture: compressed and missing tiles handled |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [GDAL](http://www.gdal.org/)
- [Image Alchemy](https://fileformats.archiveteam.org/wiki/Image_Alchemy) (read-only)

## Documentation

- [Hexagon Geospatial Documentation Portal](https://hexagongeospatial.fluidtopics.net/) → Search for "ERDAS IMAGINE File Format Concept".
- [ERDAS IMAGINE .img Files](ftp://ftp.ecn.purdue.edu/jshan/86/help/html/appendices/erdas_imagine__img_files.htm)

### More links

- [GDAL page on Erdas Imagine .img](http://www.gdal.org/frmt_hfa.html)
- [Erdas Imagine](https://en.wikipedia.org/wiki/Erdas_Imagine)
- [ERDAS Imagine website](https://www.hexagongeospatial.com/products/power-portfolio/erdas-imagine)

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

- Date: <http://fileformats.archiveteam.org/wiki/ERDAS_Imagine_IMG>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ERDAS_Imagine_IMG), CC0
- [gdal: `doc/source/drivers/raster/hfa.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/hfa.rst)
