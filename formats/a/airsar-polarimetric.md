---
id: airsar-polarimetric
name: "AIRSAR polarimetric"
also_known_as: ["AIRSAR compressed Stokes matrix"]
kinds: ["scientific or geospatial"]
extensions: ["dat"]
mime_types: []
platforms: []
developers: ["NASA Jet Propulsion Laboratory"]
first_released: "~1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# AIRSAR polarimetric

Radar pictures from AIRSAR, a radar that NASA's Jet Propulsion Laboratory flew on an aircraft. Each pixel describes how the ground reflected radio waves of different polarisation. The files are usually named after the flight, ending in `_l.dat` or `_c.dat` for the radio band.

## How to recognise it

The file starts with a text header. Its first field is `RECORD LENGTH IN BYTES =`, in a line of 50 characters.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Data formats 0.10 | 29 February 1996 | First version of the document | [JPL document](http://airsar.jpl.nasa.gov/data/data_format.pdf) |
| 0.12 | 14 April 1999 | More fields written down for the height map header | as above |
| 0.17 | 20 May 2003 | Calibration and processing versions added to the first header | as above |

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads most kinds; turns the packed matrix into six bands of numbers; ignores the other files that come with a picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [AIRSAR integrated processor: data formats, version 0.17](http://airsar.jpl.nasa.gov/data/data_format.pdf), 9 June 2003, the full specification
- [AIRSAR data format pages](http://airsar.jpl.nasa.gov/documents/dataformat.htm)
- [GDAL: AIRSAR](https://gdal.org/drivers/raster/airsar.html)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From JPL's document. The file is a row of records, all of the same length. The first ones are headers written as text, in fields of 50 characters: a name on the left and the value on the right. The first header has 20 fields, among them the record length, the number of header records, the size of the picture, and the offsets of the data and the other headers.

The polarimetric data takes 10 bytes per pixel. They hold a packed form of the Stokes matrix, a 4 × 4 table of numbers that is the same on both sides of its diagonal. A record is one row. From GDAL's source, with b1 to b10 as signed bytes and "signed square" for a number times its size without the sign:

| Value | Formula |
| --- | --- |
| M11 | (b2 / 254 + 1.5) × 2^b1 |
| M12 | M11 × b3 / 127 |
| M13, M14, M23, M24 | M11 × the signed square of b4, b5, b6 or b7 / 127² |
| M33, M34, M44 | M11 × b8, b9 or b10 / 127 |
| M22 | M11 − M33 − M44 |

## Open questions and notes

- The first version of the format document is from 1996. The date of about 1990 has no source.

## Sources

- Date: no source
- [gdal: `doc/source/drivers/raster/airsar.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/airsar.rst)
- [AIRSAR data formats, version 0.17](http://airsar.jpl.nasa.gov/data/data_format.pdf)
