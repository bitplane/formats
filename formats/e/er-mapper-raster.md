---
id: er-mapper-raster
name: "ER Mapper Raster"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["ers"]
mime_types: []
platforms: ["Windows"]
developers: ["Earth Resource Mapping"]
first_released: "~1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "ER Mapper Raster"
  pronom: ["fmt/372"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# ER Mapper Raster

The format of ER Mapper, a program for satellite and aerial pictures. A text file with the extension `.ers` describes the picture, and a second file, usually with no extension, holds the pixels.

## How to recognise it

The .ers file likely begins with a line that reads "`DatasetHeader Begin`", and contains a line that reads "`DataType = Raster`".

## Versions and variants

None were found. The text file can also describe a processing recipe (an "algorithm") instead of a picture. PRONOM: [fmt/372](https://pronom.nationalarchives.gov.uk/fmt/372).

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads and writes; algorithms are not supported |
| Image Alchemy | listed by the ArchiveTeam wiki |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Hexagon Geospatial Documentation Portal](https://hexagongeospatial.fluidtopics.net/): search for "ER Mapper Raster File Format" and "Raster Datasets and Header Files"
- [GDAL: ERS](https://gdal.org/en/stable/drivers/raster/ers.html)

## Samples

None recorded yet.

## Original software

- [ER Mapper 7.1](https://archive.org/details/er-mapper-7.1_202507), Windows, archive.org

## Related formats

- [ER Mapper Vector](../e/er-mapper-vector.md): drawings from the same program
- [ECW](../e/ecw.md): compressed format by the same company

## Technical specification

The `.ers` file is a list of names and values in blocks. The pixels have no header of their own.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ER_Mapper_Raster), CC0
- [gdal: `doc/source/drivers/raster/ers.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/ers.rst)
- [GDAL: ERS](https://gdal.org/en/stable/drivers/raster/ers.html)
