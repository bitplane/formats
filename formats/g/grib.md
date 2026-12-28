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
status: researched
needs: []
---

# GRIB

GRIB (Gridded Binary) is the standard format for weather data. Each file is a series of tables, for example with the temperature at many points of the Earth. It is not a picture until a program gives the numbers colours.

## How to recognise it

Files begin with ASCII characters "`GRIB`", and end with "`7777`".

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| first | 1985 | | [Wikipedia: GRIB](https://en.wikipedia.org/wiki/GRIB) |
| edition 1, revised | February 1994 | major changes | [Wikipedia: GRIB](https://en.wikipedia.org/wiki/GRIB) |
| edition 2 | 2003 | | [Wikipedia: GRIB](https://en.wikipedia.org/wiki/GRIB) |

PRONOM: [fmt/284](https://pronom.nationalarchives.gov.uk/fmt/284) and [fmt/285](https://pronom.nationalarchives.gov.uk/fmt/285).

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads the tables |
| Pillow | recognises the file, but needs another program to read it |
| GrADS | free program for weather data (Wikipedia, which lists many more) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Guide to GRIB](http://www.wmo.int/pages/prog/www/WDM/Guides/Guide-binary-2.html)
- <http://www.nco.ncep.noaa.gov/pmb/docs/on388/>

### More links

- [Wikipedia article](https://en.wikipedia.org/wiki/GRIB)
- [GRIB File Format Summary](https://www.fileformat.info/format/grib/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)
- [GRIB.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FGRIB%2FGRIB.TXT): Office Note 388 of the National Meteorological Center: edition 1 of GRIB, 1993, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

- [Free GRIB Files from GMN Marine Weather Services](http://www.globalmarinenet.com/grib_downloads.php)
- <ftp://ftp.cpc.ncep.noaa.gov/wd51we/wgrib/land.grb>

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Big records follow one another. Each begins with `GRIB` and ends with `7777`. Between them are parts that describe the measurement and the grid, and then the packed numbers. See the documentation.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/GRIB>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/GRIB), CC0
- [gdal: `doc/source/drivers`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers)
- [pillow: `src/PIL/GribStubImagePlugin.py`](https://github.com/python-pillow/Pillow/blob/293218ad059d994baf1777d882911bed6a49704a/src/PIL/GribStubImagePlugin.py)
- [Wikipedia: GRIB](https://en.wikipedia.org/wiki/GRIB)
- [GRIB File Format Summary](https://www.fileformat.info/format/grib/egff.htm)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
