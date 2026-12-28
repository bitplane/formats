---
id: cadrg
name: "CADRG"
also_known_as: ["Compressed ARC Digitized Raster Graphics"]
kinds: ["scientific or geospatial"]
extensions: ["toc"]
mime_types: []
platforms: []
developers: ["National Geospatial-Intelligence Agency"]
first_released: "1994"
date_basis: "sourced"
registry_ids:
  just_solve: "CADRG"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["versions", "samples", "original software"]
---

# CADRG

Scanned maps and charts for military computers, cut into small squares and strongly packed. They are made from [ADRG](../a/adrg.md) maps and other sources. A set has many picture files and a table of contents, `A.TOC`.

## How to recognise it

Not recorded for the table of contents. Each picture is a [NITF](../n/national-imagery-transmission-format.md) file.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads the pictures; reads the set through `A.TOC`; since version 3.13 it can also write both |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [MIL-PRF-89038](http://everyspec.com/MIL-PRF/MIL-PRF-080000-99999/MIL-PRF-89038_25371/), the specification of 1994
- [GDAL: RPFTOC](https://gdal.org/en/stable/drivers/raster/rpftoc.html)

## Samples

None recorded yet.

## Original software

- [FalconView](https://sites.gatech.edu/falconview/), Georgia Tech, a map program for Windows, first released in 1994, which shows these maps. It is free for offices of the American government; others needed a licence, and there was an open source version, which is no longer kept up

No program that writes the maps was found. In December 2026 archive.org was searched for the format and for FalconView.

## Related formats

- [ADRG](../a/adrg.md): the larger maps it is made from
- [NITF](../n/national-imagery-transmission-format.md): the wrapper of each picture

## Technical specification

From the summary of the specification and GDAL's page. The maps follow the Raster Product Format (RPF), a set of rules for map pictures. The larger map is first made smaller, then packed with loss. `A.TOC` lists the areas in the set; each has a scale and a grid of pictures, and some may be missing. The rest of the specification was not read.

## Open questions and notes

None recorded yet.

## Sources

- Date: [MIL-PRF-89038](http://everyspec.com/MIL-PRF/MIL-PRF-080000-99999/MIL-PRF-89038_25371/) is dated 6 October 1994
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/CADRG), CC0
- [gdal: `doc/source/drivers/raster/rpftoc.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/rpftoc.rst)
