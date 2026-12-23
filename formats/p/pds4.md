---
id: pds4
name: "PDS4"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: []
mime_types: []
platforms: []
developers: []
first_released: "2013"
date_basis: "sourced"
registry_ids:
  just_solve: "PDS4"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["versions"]
---

# PDS4

PDS4 is a format developed by NASA as the successor to [PDS](../p/pds.md).

The fact that a "PDS4 Version 1.0" exists suggests that the "4" is supposed to be part of the format name, as opposed to a version number.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| GDAL | decodes the picture: raw or GeoTIFF data described by an XML label |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [PDS3/PDS4 Transform Tool](http://pds.nasa.gov/pds4/software/transform/current/) (Java binary)

## Documentation

- PDS4 Standards Reference: [Current version](http://pds.nasa.gov/pds4/doc/sr/current) - [All versions](http://pds.nasa.gov/pds4/doc/sr/)

### More links

- [PDS4 main page](http://pds.nasa.gov/pds4/about/)
- [PDS4 Version 1.0 Functionality](http://pds.nasa.gov/pds4/about/currentFunction.shtml)

## Samples

- [Transform Tool](http://pds.nasa.gov/pds4/software/transform/current/) → [Download](ftp://pds.nasa.gov/pub/toplevel/2010/preparation/transform-0.1.0-bin.tar.gz) → examples/i943630r.*

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PDS4>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PDS4), CC0
- [gdal: `doc/source/drivers/raster/pds4.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/pds4.rst)
