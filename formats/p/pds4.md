---
id: pds4
name: "PDS4"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["xml"]
mime_types: []
platforms: []
developers: ["National Aeronautics and Space Administration"]
first_released: "2013"
date_basis: "sourced"
registry_ids:
  just_solve: "PDS4"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["versions"]
---

# PDS4

NASA's current format for planetary science data, and the successor to [PDS](../p/pds.md). Each product is an XML label file with one or more plain data files beside it.

## How to recognise it

The label is an XML file. The data files have no signature of their own.

## Versions and variants

The standard has been revised many times since version 1.0 of 2013; PDS keeps [all releases](https://pds.nasa.gov/datastandards/documents/). They were not compared.

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads and writes; raw or uncompressed GeoTIFF data; also tables; browse pictures in PNG or GeoTIFF from GDAL 3.14, reading only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [PDS3/PDS4 Transform Tool](http://pds.nasa.gov/pds4/software/transform/current/) (Java binary)

## Documentation

- [PDS4 documents](https://pds.nasa.gov/datastandards/documents/), including the Standards Reference

## Samples

- [Transform Tool](http://pds.nasa.gov/pds4/software/transform/current/) → [Download](ftp://pds.nasa.gov/pub/toplevel/2010/preparation/transform-0.1.0-bin.tar.gz) → examples/i943630r.*

## Original software

None recorded yet.

## Related formats

- [PDS](../p/pds.md): versions 1 to 3
- [ISIS3 cube](../u/usgs-isis3-cube.md): GDAL calls it part of the same family

## Technical specification

The XML label describes the arrays in the data file: their size, the order of the axes and the type of each value.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PDS4>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PDS4), CC0
- [gdal: `doc/source/drivers/raster/pds4.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/pds4.rst)
