---
id: hgt
name: "HGT"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["hgt"]
mime_types: []
platforms: []
developers: ["NASA"]
first_released: "~2003"
date_basis: "estimate, with a sourced limit of >=2000"
registry_ids:
  just_solve: "HGT"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# HGT

HGT (Height) files contain elevation data for regions of the Earth's surface, as acquired by the Shuttle Radar Topography Mission (STRM). The location of the region for data contained in a file is described by the name of the file itself. Each file describes a tile with a height of one degree of latitude and a width of one degree of longitude. The name of each file refers to the latitude and longitude at the lower left corner of the tile.

## How to recognise it

The filename extension .hgt is used.

## Versions and variants

GDAL knows three kinds, with a height for every 3 seconds, 1 second or half a second of a degree.

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads the kinds with 3 seconds and 1 second, also inside a zip file; reads and writes the kind with half a second |
| [python-hgt](https://bitbucket.org/dboddie/python-hgt) | Python tools that read the format |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [Shuttle Radar Topography Mission](http://www2.jpl.nasa.gov/srtm/)
- [SRTM Topography](http://dds.cr.usgs.gov/srtm/version2_1/Documentation/)
- [Continent definitions](http://dds.cr.usgs.gov/srtm/version2_1/Documentation/Continent_def.gif) showing the regions covered by the data.

## Samples

- [SRTM Version 2.1 datasets](http://dds.cr.usgs.gov/srtm/version2_1/)
- [Digital Elevation Data](http://www.viewfinderpanoramas.org/dem3.html) based on the SRTM data with fixes to areas with voids.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

What the ArchiveTeam wiki says:

### Format

Each file consists of a sequence of 16-bit signed values stored in big-endian [byte order](https://fileformats.archiveteam.org/wiki/Endianness), arranged in row major order, meaning that the samples for each row are stored consecutively. The total number of values depends on the dimensions of the dataset held by each file. For 1 arc-second resolution data, each file will contain 3601 * 3601 values; for 3 arc-second resolution data, each file will contain 1201 * 1201 values.

Each value corresponds to the elevation measured in meters referenced to the WGS84 geoid. A value of −32768 means that no height is known. GDAL also reads files of 1801 values by 3601 rows, and of 7201 by 7201.

The order of rows runs from north to south and the order of values in each row runs from west to east. This means that the first value in the last row in each file corresponds to the position specified by the name of the file. Each tile described by the data overlaps adjacent tiles to the north and south by a single row in each direction, and to the west and east by a single column in each direction. In other words, the first row of values in a file is the same as the last row of values in the file that describes the tile immediately to the north of it. Similarly, the last column of values will be the same as the first column of values in the file that describes the tile immediately to the east of it.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Shuttle_Radar_Topography_Mission>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/HGT), CC0
- [gdal: `doc/source/drivers/raster/srtmhgt.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/srtmhgt.rst)
- [GDAL: SRTM HGT](https://gdal.org/en/stable/drivers/raster/srtmhgt.html)
