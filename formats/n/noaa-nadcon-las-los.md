---
id: noaa-nadcon-las-los
name: "NADCON grid files (LAS and LOS)"
also_known_as: ["NADCON latitude and longitude shift grid"]
kinds: ["scientific or geospatial"]
extensions: ["las", "los", "geo"]
mime_types: []
platforms: []
developers: ["US National Geodetic Survey"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples", "original software"]
---

# NADCON grid files (LAS and LOS)

A pair of files with corrections between the old and new geodetic datums of the United States. The `.las` file holds the shift in latitude and the `.los` file the shift in longitude, both in seconds of arc. NADCON used them up to version 4.2. The same layout with the extension `.geo` holds heights of the geoid.

## How to recognise it

The file starts with the text `NADCON EXTRACTED REGION`, or `GEOID EXTRACTED REGION` for a `.geo` file. At byte 56 comes `NADGRD` or `GEOGRD`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads all three |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Report NOS NGS 63 by the National Geodetic Survey, section 10.1](https://geodesy.noaa.gov/library/pdfs/NOAA_TR_NOS_NGS_0063.pdf): the maker's own account of the layout, and of its faults
- [GDAL loslasdataset.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/frmts/raw/loslasdataset.cpp): reader, with the notes on `.geo`

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [NGS binary grid (.b)](../n/noaa-b-grid.md): the format that took its place
- [NTv2 grid shift file (GSB)](../n/ntv2-grid-shift.md): the Canadian format for the same work

## Technical specification

Numbers have the low byte first in the files GDAL reads. The file is made of records that are all (columns + 1) × 4 bytes long. The header takes up the first record.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 56 | `NADCON EXTRACTED REGION`, filled with spaces |
| 56 | 8 | `NADGRD`, filled with spaces |
| 64 | 4 | number of columns, integer |
| 68 | 4 | number of rows, integer |
| 72 | 4 | number of layers, always 1 |
| 76 | 4 | longitude of the south-west corner, float, −180 to 180 |
| 80 | 4 | step between columns, float, in degrees |
| 84 | 4 | latitude of the south-west corner, float |
| 88 | 4 | step between rows, float, in degrees |
| 92 | 4 | turn of the grid, float, always 0 |
| 96 | | blanks up to the end of the first record |

Each following record is one row: four bytes to skip, then one 4-byte float per column. The southernmost row comes first and each row runs from west to east.

In a `.los` file a positive shift points to the west. A `.geo` file holds heights in metres.

## Open questions and notes

- The header needs 96 bytes, so a grid with fewer than 23 columns does not fit this format. The report calls that a fault of the design.
- The report also says that the grids for American Samoa were stored upside down: their latitudes run from 14 to 20 instead of −20 to −14.
- `.las` is also the extension of laser scan files from aircraft, which are something else.
- One search of public code turned up copies of GDAL and the agency's own FORTRAN program, but no other open reader.

## Sources

- Date: no source
- [Report NOS NGS 63 by the National Geodetic Survey, section 10.1](https://geodesy.noaa.gov/library/pdfs/NOAA_TR_NOS_NGS_0063.pdf)
- [GDAL loslasdataset.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/frmts/raw/loslasdataset.cpp)
