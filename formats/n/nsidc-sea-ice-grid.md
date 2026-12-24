---
id: nsidc-sea-ice-grid
name: "NSIDC sea ice concentration grid"
also_known_as: ["NSIDC-0051 binary"]
kinds: ["scientific or geospatial", "raster"]
extensions: ["bin"]
mime_types: []
platforms: []
developers: ["NASA Goddard Space Flight Center", "US National Snow and Ice Data Center"]
first_released: "~1996"
date_basis: "unsourced estimate"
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

# NSIDC sea ice concentration grid

A map of the Arctic or the Antarctic that says how much of the sea is covered with ice, one byte for each cell of 25 by 25 kilometres. There is one map for each day or month since 1978. The data center used this form for version 1 of the set; version 2 comes as netCDF.

## How to recognise it

The file starts with a header of 300 characters. The first six are the number for missing data, normally `00255`, and the next two groups of six the columns and the rows.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads it, since version 3.7 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Data set page with the user guide for version 1 (archived in 2020)](https://web.archive.org/web/2020/https://nsidc.org/data/nsidc-0051): the header table, the sizes and the values
- [GDAL nsidcbindataset.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/frmts/raw/nsidcbindataset.cpp): reader, with the corners of both maps

## Samples

The [data set page](https://nsidc.org/data/nsidc-0051) now offers version 2, in netCDF.

## Original software

None recorded yet.

## Related formats

- [SNODAS snow grid](../s/snodas-snow-grid.md): snow maps from the same center

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 6 | number for missing data |
| 6 | 6 | columns |
| 12 | 6 | rows |
| 18 | 6 | not used |
| 24 | 6 | latitude that the map reaches |
| 30 | 6 | turn of the map against Greenwich |
| 36 | 6 | not used |
| 42, 48 | 6 each | row and column of the pole |
| 54 | 6 | instrument |
| 60 | 6 | two codes of two letters for the content |
| 66 to 101 | 6 each | day of the year, hour and minute of the start, then of the end |
| 102, 108 | 6 each | year and day of the year |
| 114 | 6 | channel, 000 for ice |
| 120 | 6 | scale factor, 250 |
| 126 | 24 | name of the file |
| 150 | 80 | title |
| 230 | 70 | origin and date of the data |

All of it is text, and each part ends with a zero byte.

From byte 300 on there is one byte per cell, with the top row first. The Arctic map has 304 columns and 448 rows, the Antarctic one 316 columns and 332 rows. Both are polar stereographic projections.

| Value | Meaning |
|---|---|
| 0 to 250 | share of ice: value ÷ 250 |
| 251 | the round gap at the North Pole that the satellites do not see |
| 252 | not used |
| 253 | coast |
| 254 | land |
| 255 | missing |

## Open questions and notes

- The estimate for the year comes from the data center's citation, "1996, updated yearly".

## Sources

- [Data set page with the user guide for version 1 (archived in 2020)](https://web.archive.org/web/2020/https://nsidc.org/data/nsidc-0051)
- [GDAL nsidcbindataset.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/frmts/raw/nsidcbindataset.cpp)
