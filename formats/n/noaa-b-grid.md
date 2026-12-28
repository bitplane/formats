---
id: noaa-b-grid
name: "NGS binary grid (.b)"
also_known_as: ["dot b", "GEOCON grid", "NADCON 5 grid"]
kinds: ["scientific or geospatial"]
extensions: ["b"]
mime_types: []
platforms: ["Windows", "Linux"]
developers: ["US National Geodetic Survey"]
first_released: "~1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date"]
---

# NGS binary grid (.b)

A plain grid of numbers over a map, invented by Dennis Milbert at the US National Geodetic Survey in the 1990s for its geoid programs. GEOCON and NADCON 5 use it for shifts between datums. The layout is general: any values on a grid of latitudes and longitudes can go in.

## How to recognise it

There is no signature. The file starts with a 4-byte length of 44, then the header, then 44 again. The byte order can be found by seeing which way the first number is 44.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads it, since version 3.7 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Report NOS NGS 63 by the National Geodetic Survey, section 10.2](https://geodesy.noaa.gov/library/pdfs/NOAA_TR_NOS_NGS_0063.pdf): the maker's description, with all kinds of value
- [GDAL noaabdataset.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/frmts/raw/noaabdataset.cpp): reader for both byte orders

## Samples

- [g2018u0.bin](https://geodesy.noaa.gov/PC_PROD/GEOID18/Format_pc/g2018u0.bin), a real grid of the geoid model GEOID18, with the low byte first; the [download page](https://geodesy.noaa.gov/GEOID/GEOID18/downloads.shtml) has the others, also with the high byte first
- Test files of GDAL: [test.b](https://github.com/OSGeo/gdal/blob/c9aa849e9a51941f02093f081deac54259fa4a31/autotest/gdrivers/data/noaa_b/test.b) (68 bytes), [test_little_endian.b](https://github.com/OSGeo/gdal/blob/c9aa849e9a51941f02093f081deac54259fa4a31/autotest/gdrivers/data/noaa_b/test_little_endian.b) (68 bytes)

## Original software

- [INTG 3.4 for Windows](https://geodesy.noaa.gov/PC_PROD/GEOIDPGMS/intg.exe): 9 September 2019, reads heights from the grids
- [INTG 3.4, source](https://geodesy.noaa.gov/PC_PROD/GEOIDPGMS/intg_v34.zip)
- [All programs and grids of GEOID18](https://geodesy.noaa.gov/GEOID/GEOID18/downloads.shtml): the maker's page, also with INTG for Linux and the tool XNTG

## Related formats

- [NADCON grid files (LAS and LOS)](../n/noaa-nadcon-las-los.md): the older files of the same agency
- [VDatum transformation grid (GTX)](../v/vdatum-gtx.md): another grid of NOAA

## Technical specification

The file is written by FORTRAN, so every record has its length as a 4-byte integer before and after it.

The header record holds 44 bytes, or 52 with the two lengths:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | length of the record, 44 |
| 4 | 8 | latitude of the south-west corner, double |
| 12 | 8 | longitude of the south-west corner, double, to the east from 0 to 360 |
| 20 | 8 | step between rows in degrees, double |
| 28 | 8 | step between columns in degrees, double |
| 36 | 4 | number of rows |
| 40 | 4 | number of columns |
| 44 | 4 | kind of value, see below |
| 48 | 4 | length again |

| Kind | Value |
|---|---|
| −1 | 2-byte integer holding a height in the USA: height in metres = value ÷ 10 + 3,000 |
| 0 | 4-byte integer |
| 1 | 4-byte float |
| 2 | 2-byte integer |

After that each row is one record, with a length before and after. The southernmost row comes first, and each row runs from west to east.

## Open questions and notes

- GDAL refuses kind −1.
- The year is unknown; the report says only "in the 1990's". It dates kind −1 to June 1999.
- One search of public code found no reader apart from GDAL and its copies.

## Sources

- [Report NOS NGS 63 by the National Geodetic Survey, section 10.2](https://geodesy.noaa.gov/library/pdfs/NOAA_TR_NOS_NGS_0063.pdf)
- [GDAL noaabdataset.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/frmts/raw/noaabdataset.cpp)
