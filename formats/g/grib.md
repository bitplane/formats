---
id: grib
name: "GRIB"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["grb"]
mime_types: []
platforms: []
developers: ["World Meteorological Organization"]
first_released: "1985"
date_basis: "sourced"
registry_ids:
  just_solve: "GRIB"
  pronom: ["fmt/284", "fmt/285"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["versions"]
---

# GRIB

GRIB (Gridded Binary) is data format similar to a raster image format, used mainly for meteorological data.

## How to recognise it

Files begin with ASCII characters "`GRIB`", and end with "`7777`".

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Gridded Binary | 1.0 | [fmt/284](https://pronom.nationalarchives.gov.uk/fmt/284) |
| Gridded Binary | 2.0 | [fmt/285](https://pronom.nationalarchives.gov.uk/fmt/285) |

## What opens it

| Program | What it does |
|---|---|
| Pillow | identifies only |
| GDAL | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Guide to GRIB](http://www.wmo.int/pages/prog/www/WDM/Guides/Guide-binary-2.html)
- <http://www.nco.ncep.noaa.gov/pmb/docs/on388/>

### More links

- [Wikipedia article](https://en.wikipedia.org/wiki/GRIB)
- [GRIB File Format Summary](https://www.fileformat.info/format/grib/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)

## Samples

- [Free GRIB Files from GMN Marine Weather Services](http://www.globalmarinenet.com/grib_downloads.php)
- <ftp://ftp.cpc.ncep.noaa.gov/wd51we/wgrib/land.grb>

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- counted as read by Pillow, which only names the file

## Sources

- Date: <https://en.wikipedia.org/wiki/GRIB>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/GRIB), CC0
- [gdal: `doc/source/drivers`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers)
- [pillow: `src/PIL/GribStubImagePlugin.py`](https://github.com/python-pillow/Pillow/blob/293218ad059d994baf1777d882911bed6a49704a/src/PIL/GribStubImagePlugin.py)
