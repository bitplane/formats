---
id: cadrg
name: "CADRG"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["toc"]
mime_types: []
platforms: []
developers: ["National Geospatial-Intelligence Agency"]
first_released: "<=1994"
date_basis: "sourced"
registry_ids:
  just_solve: "CADRG"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["versions", "samples"]
---

# CADRG

Compressed ARC Digital Raster Graphics (CADRG) is a format intended for use with systems that display raster graphics of maps. Its relationship to [ADRG](../a/adrg.md) is not clear. It is related to [National Imagery Transmission Format](../n/national-imagery-transmission-format.md) in some way.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| GDAL | decodes the picture: joins the frames listed in A.TOC |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [GDAL](http://www.gdal.org/)

## Documentation

- [MIL-C-89038: Compressed ARC Digital Raster Graphics](http://earth-info.nga.mil/publications/specs/printed/89038/89038_CADRG.pdf) (1994-10-06)
- [EverySpec: MIL-PRF-89038](http://everyspec.com/MIL-PRF/MIL-PRF-080000-99999/MIL-PRF-89038_25371/)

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

- Date: <http://fileformats.archiveteam.org/wiki/CADRG>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/CADRG), CC0
- [gdal: `doc/source/drivers/raster/rpftoc.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/rpftoc.rst)
