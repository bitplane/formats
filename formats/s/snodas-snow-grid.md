---
id: snodas-snow-grid
name: "SNODAS snow grid"
also_known_as: ["Snow Data Assimilation System grid", "NOHRSC GIS/RS raster file"]
kinds: ["scientific or geospatial"]
extensions: ["dat", "txt", "hdr"]
mime_types: []
platforms: []
developers: ["US National Operational Hydrologic Remote Sensing Center"]
first_released: ">=2003"
date_basis: "sourced limit: the date of the first data"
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

# SNODAS snow grid

A daily map of the snow in the United States, with one square kilometre to a cell. Separate files give the depth of the snow, the water in it, how much has melted and so on. Each map is a file of bare numbers with a text file beside it.

## How to recognise it

The text file starts with `Format version: NOHRSC GIS/RS raster file v1.1`. The data file has no signature. Its size is 46,478,370 bytes for the map of the 48 states and 67,108,864 for the wider one.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads a data file through its text file |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [SNODAS user guide of the National Snow and Ice Data Center](https://nsidc.org/sites/default/files/g02158-v001-userguide_2_1.pdf): names, units, scale factors, sizes and corners
- [How to convert SNODAS files, National Snow and Ice Data Center](https://nsidc.org/data/user-resources/help-center/how-do-i-convert-snodas-binary-files-geotiff-or-netcdf): size and corners for both maps, before and after 1 October 2013
- [GDAL snodasdataset.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/frmts/raw/snodasdataset.cpp): the lines of the text file it uses

## Samples

The [data set page](https://nsidc.org/data/g02158/versions/1) of the National Snow and Ice Data Center gives all days to download.

## Original software

None recorded yet.

## Related formats

- [ENVI labelled raster](../e/envi-labelled-raster.md): the data center suggests writing a header of this kind, so that other programs can open the data
- [NSIDC sea ice concentration grid](../n/nsidc-sea-ice-grid.md): ice maps from the same center

## Technical specification

The data file holds 2-byte signed integers, high byte first, row by row from the north-west corner. It has no header.

| Map | Columns | Rows |
|---|---|---|
| Masked, file name begins with `us` | 6,935 | 3,351 |
| Unmasked, file name begins with `zz` | 8,192 | 4,096 |

A cell is 30 seconds of arc wide and high. The value −9999 means that there is none.

The number in the file name says what is stored. Divide the value by the factor to get the amount.

| Code | Content | Unit | Factor |
|---|---|---|---|
| 1025, with `IL01` | snowfall and other solid precipitation in 24 hours | kg/m² | 10 |
| 1025, with `IL00` | rain in 24 hours | kg/m² | 10 |
| 1034 | water in the snow | m | 1,000 |
| 1036 | depth of the snow | m | 1,000 |
| 1038 | average temperature of the snow | K | 1 |
| 1039 | loss of blowing snow into the air | m | 100,000 |
| 1044 | melt water running off below the snow | m | 100,000 |
| 1050 | loss of the snow cover into the air | m | 100,000 |

The text file has lines of a name, a colon and a value. The most useful ones are `Data file pathname`, `Data units`, `Number of columns`, `Number of rows`, `Data bytes per pixel` (2), `No data value`, `Minimum x-axis coordinate`, `Maximum x-axis coordinate` and the same for y. The four coordinates are the outer edges of the map in degrees on WGS84.

## Open questions and notes

- The text file had the extension `.hdr` until July 2019 and `.txt` after that. The change was made so that ENVI and ArcGIS would not take it for their own header.
- On 1 October 2013 the map moved by about a twentieth of a cell.

## Sources

- [SNODAS user guide of the National Snow and Ice Data Center](https://nsidc.org/sites/default/files/g02158-v001-userguide_2_1.pdf)
- [How to convert SNODAS files, National Snow and Ice Data Center](https://nsidc.org/data/user-resources/help-center/how-do-i-convert-snodas-binary-files-geotiff-or-netcdf)
- [GDAL snodasdataset.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/frmts/raw/snodasdataset.cpp)
