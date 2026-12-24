---
id: vdatum-gtx
name: "VDatum transformation grid (GTX)"
also_known_as: ["datum transformation grid"]
kinds: ["scientific or geospatial"]
extensions: ["gtx"]
mime_types: []
platforms: []
developers: ["NOAA"]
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
needs: ["date", "samples"]
---

# VDatum transformation grid (GTX)

A grid of height differences between two vertical datums, for example between mean high water and mean sea level. VDatum, a program by the American NOAA, uses it, and other mapping programs read it. It has nothing to do with the GTX texture files of the Wii U.

## How to recognise it

There is no signature. The file size is 40 + rows × columns × 4 (or × 8 in older files), with the rows and columns at bytes 32 and 36, high byte first.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| Text | one header line, then one value per line; used before VDatum 2 | VDatum format page |
| Binary, 8-byte values | values as doubles | VDatum format page |
| Binary, 4-byte values | values as floats, since 1 October 2009 | VDatum format page |

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads and writes the binary form |
| PROJ | reads the binary form with 4-byte values |
| VDatum | the program the format comes from |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NOAA VDatum, Interpolation and Transformation Grid Format](https://vdatum.noaa.gov/docs/gtx_info.html): the maker's description of the text and the binary form
- [GDAL gtxdataset.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/frmts/raw/gtxdataset.cpp): reader and writer
- [PROJ grids.cpp](https://github.com/OSGeo/PROJ/blob/85154a1bd9c6f859fc9d6014e9436a06138f6300/src/grids.cpp): a second reader

## Samples

None recorded yet.

## Original software

VDatum is free from [NOAA](https://vdatum.noaa.gov/).

## Related formats

- [NTv2 grid shift file (GSB)](../n/ntv2-grid-shift.md): shifts in position
- [NGS binary grid (.b)](../n/noaa-b-grid.md): the grid file of the same agency's geodesists
- [BYN geoid grid](../b/byn-geoid-grid.md): the Canadian counterpart for heights
- [GTX (Wii U)](../w/wii-u-gtx.md): a different format with the same extension

## Technical specification

All numbers have the high byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | latitude of the lower left point, double |
| 8 | 8 | longitude of the lower left point, double, counted to the east; often 0 to 360 |
| 16 | 8 | step in latitude, double |
| 24 | 8 | step in longitude, double |
| 32 | 4 | number of rows |
| 36 | 4 | number of columns |
| 40 | | values, 4-byte float (8-byte double in older files) |

The southernmost row comes first and each row runs from west to east. The value −88.8888 means that nothing is known at that point.

Values are normally in metres. The VERTCON grids are in millimetres and the NADCON 5 grids in seconds of arc.

The text form has the six header numbers in the same order on one line, separated by spaces, and then one value on each line.

## Open questions and notes

- The page says that latitude comes before longitude in both the corner and the steps; GDAL and PROJ read it so.
- PROJ always takes 4-byte values. GDAL chooses the size from the length of the file.

## Sources

- Date: no source
- [NOAA VDatum, Interpolation and Transformation Grid Format](https://vdatum.noaa.gov/docs/gtx_info.html)
- [GDAL gtxdataset.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/frmts/raw/gtxdataset.cpp)
- [PROJ grids.cpp](https://github.com/OSGeo/PROJ/blob/85154a1bd9c6f859fc9d6014e9436a06138f6300/src/grids.cpp)
