---
id: erdas-imagine-img
name: "ERDAS Imagine IMG"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["img", "ige"]
mime_types: []
platforms: []
developers: ["ERDAS"]
first_released: "~1992"
date_basis: "sourced"
registry_ids:
  just_solve: "ERDAS Imagine IMG"
  pronom: ["fmt/1215"]
  wikidata: []
  loc: ["fdd000420"]
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# ERDAS Imagine IMG

The picture format of ERDAS IMAGINE, a program for satellite and aerial pictures. It keeps the pixels in tiles, with smaller copies for quick display. It is built on ERDAS's own container, HFA.

## How to recognise it

Extension `.img`; `.ige` for the pixels of very large pictures. Files begin with `EHFA_HEADER_TAG`, as do other files based on HFA (Library of Congress).

## Versions and variants

The Library of Congress describes all versions of the format together. Some files name a version of ERDAS IMAGINE, such as 9.3. PRONOM: [fmt/1215](https://pronom.nationalarchives.gov.uk/fmt/1215).

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads and writes: whole, floating-point and complex numbers, palettes, map positions; reads compressed tiles |
| Image Alchemy | reads (ArchiveTeam wiki) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Library of Congress: ERDAS IMAGINE .img](https://www.loc.gov/preservation/digital/formats/fdd/fdd000420.shtml), with links to ERDAS's own documents
- [Hexagon Geospatial Documentation Portal](https://hexagongeospatial.fluidtopics.net/): search for "ERDAS IMAGINE File Format Concept"
- [GDAL: HFA](https://gdal.org/en/stable/drivers/raster/hfa.html)
- [Dump of the structure of a sample file](http://web.archive.org/web/20090902221811/http://home.gdal.org/projects/imagine/dump.txt) (archived)

## Samples

None recorded yet.

## Original software

- ERDAS IMAGINE, Hexagon, commercial

## Related formats

- [ERDAS LAN/GIS](../e/erdas-lan-gis.md): the format it seems to have replaced

## Technical specification

HFA is a tree of named parts, and the file describes its own data types. Pictures over 2 GB keep their pixels in a second file.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/ERDAS_Imagine_IMG>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ERDAS_Imagine_IMG), CC0
- [gdal: `doc/source/drivers/raster/hfa.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/hfa.rst)
- [Library of Congress: ERDAS IMAGINE .img](https://www.loc.gov/preservation/digital/formats/fdd/fdd000420.shtml)
