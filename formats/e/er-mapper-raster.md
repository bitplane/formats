---
id: er-mapper-raster
name: "ER Mapper Raster"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["ers"]
mime_types: []
platforms: []
developers: []
first_released: "~1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "ER Mapper Raster"
  pronom: ["fmt/372"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["date", "versions", "samples"]
---

# ER Mapper Raster

ER Mapper Raster (sometimes called ERS) is a raster image file format associated with the ER Mapper and ER Viewer products currently owned by Hexagon Geospatial. "ER" stands for Earth Resource.

It was once owned by [ERDAS](https://fileformats.archiveteam.org/wiki/ERDAS), so it may be called ERDAS ER Mapper, or a similar name.

It consists of a text-based .ers file containing image attributes and metadata, and another file (usually with no extension) containing the image data.

See also [ER Mapper Vector](../e/er-mapper-vector.md) and [ERDAS](https://fileformats.archiveteam.org/wiki/ERDAS).

## How to recognise it

The .ers file likely begins with a line that reads "`DatasetHeader Begin`", and contains a line that reads "`DataType = Raster`".

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Earth Resource Satellite Image Header Format | not given | [fmt/372](https://pronom.nationalarchives.gov.uk/fmt/372) |

## What opens it

| Program | What it does |
|---|---|
| GDAL | decodes the picture: raw rasters with an .ers header; ER Mapper algorithms are not supported |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [GDAL](http://www.gdal.org/)
- [Image Alchemy](https://fileformats.archiveteam.org/wiki/Image_Alchemy)

## Documentation

- [Hexagon Geospatial Documentation Portal](https://hexagongeospatial.fluidtopics.net/) → Search for "ER Mapper Raster File Format" and "Raster Datasets and Header Files".

### More links

- [GDAL page on ERS](http://www.gdal.org/frmt_ers.html)
- [Hexagon Geospatial website](http://www.hexagongeospatial.com/)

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
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ER_Mapper_Raster), CC0
- [gdal: `doc/source/drivers/raster/ers.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/ers.rst)
