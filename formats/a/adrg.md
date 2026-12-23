---
id: adrg
name: "ADRG"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["gen", "thf", "img"]
mime_types: []
platforms: []
developers: ["National Geospatial-Intelligence Agency"]
first_released: "~1989"
date_basis: "sourced"
registry_ids:
  just_solve: "ADRG"
  pronom: []
  wikidata: []
  loc: ["fdd000282"]
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["versions"]
---

# ADRG

ARC Digitized Raster Graphics (ADRG ) is a set of file formats, and a file layout scheme, intended for use with systems that display raster graphics of maps.

See also [CADRG](../c/cadrg.md) (Compressed ARC Digital Raster Graphics).

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| GDAL | decodes the picture: opened through the .gen or .thf file |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [GDAL](http://www.gdal.org/)

## Documentation

- [MIL-A-89007: ARC Digitized Raster Graphics](http://earth-info.nga.mil/publications/specs/printed/89007/89007_ADRG.pdf) (1990-02-22)

### More links

- [GISWiki: ARC Digitized Raster Graphics](http://giswiki.org/wiki/ARC_Digitized_Raster_Graphics)

## Samples

- <https://github.com/OSGeo/gdal/tree/trunk/autotest/gdrivers/data/USRP_PCB0>

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/ADRG>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ADRG), CC0
- [gdal: `doc/source/drivers/raster/adrg.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/adrg.rst)
