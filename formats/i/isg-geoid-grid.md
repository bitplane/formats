---
id: isg-geoid-grid
name: "ISG geoid grid"
also_known_as: ["ISG ASCII format"]
kinds: ["scientific or geospatial"]
extensions: ["isg"]
mime_types: []
platforms: []
developers: ["International Service for the Geoid"]
first_released: "2015"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples"]
---

# ISG geoid grid

A text file with a model of the geoid, the surface that stands for sea level, over a country or region. The International Service for the Geoid at the Politecnico di Milano hands out all its models in this form.

## How to recognise it

A text file with a line that starts with `begin_of_head` and a later one that starts with `end_of_head`. Any text may stand before the first of them.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| 1.0 | in use since 2015; one grid of undulations | document of January 2016 |
| 1.01 | takes the place of 1.0 | document of September 2018 |
| 2.0 | adds loose points, map coordinates, degrees with minutes and seconds, and more header lines | document of June 2020 |

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads grids, since version 3.1 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Format page of the International Service for the Geoid](https://www.isgeoid.polimi.it/Geoid/format_specs.html): links to all versions
- [ISG format 1.0](https://www.isgeoid.polimi.it/Geoid/ISG_format_v10_20160121.pdf): every header line, with an example
- [ISG format 2.0](https://www.isgeoid.polimi.it/Geoid/ISG_format_v20_20200625.pdf): grids and loose points, with examples
- [GDAL aaigriddataset.cpp, class ISGDataset](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/frmts/aaigrid/aaigriddataset.cpp): reader

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [BYN geoid grid](../b/byn-geoid-grid.md): the binary grid of the Canadian survey
- [Arc/Info ASCII Grid](../a/arc-info-ascii-grid.md): a more general text grid
- [ISM engine ISG picture](../i/ism-isg.md): a different format with the same extension

## Technical specification

The file has three parts: free text, the header between the lines `begin_of_head` and `end_of_head`, and the values.

A header line is a key, a separator and a value. The separator is `:` for words and `=` for numbers, with a space on each side. Keys are padded to 10 characters in version 1.0 and 14 in version 2.0.

| Key | Meaning |
|---|---|
| `model name`, `model year`, `model type` | what the model is |
| `units` (1.0) or `data units` (2.0) | unit of the values, such as `meters` |
| `data type` | `geoid` or `quasi-geoid` |
| `data format` | `grid` or `sparse` |
| `data ordering` | normally `N-to-S, W-to-E` |
| `reference` (1.0) or `ref ellipsoid`, `ref frame` (2.0) | what the heights and positions refer to |
| `coord type`, `coord units` | `geodetic` or `projected`; `deg`, `dms`, `meters` or `feet` |
| `lat min`, `lat max`, `lon min`, `lon max` | edges of the grid; `north min`, `east min` and so on for map coordinates |
| `delta lat`, `delta lon` | steps |
| `nrows`, `ncols` | size of the grid |
| `nodata` | the number that means "no value", such as −9999.0000 |
| `ISG format` | version |

The values follow row by row, separated by spaces. The first row is the northernmost and each row runs from west to east.

In version 1.0 a value belongs to the middle of a cell, so the number of rows is the height of the area divided by the step. In version 2.0 a value belongs to a crossing of the grid lines, and there is one row more than that; the same goes for columns.

With `sparse`, each line has the latitude, the longitude and the value of one point.

## Open questions and notes

- The document for version 1.0 has the two formulas for the rows and columns the wrong way round. Its own example shows what was meant.
- Not listed above: the header lines for the tide system, the height datum, the map projection, the EPSG code and the date of the file.

## Sources

- [Format page of the International Service for the Geoid](https://www.isgeoid.polimi.it/Geoid/format_specs.html)
- [ISG format 1.0](https://www.isgeoid.polimi.it/Geoid/ISG_format_v10_20160121.pdf)
- [ISG format 2.0](https://www.isgeoid.polimi.it/Geoid/ISG_format_v20_20200625.pdf)
- [GDAL aaigriddataset.cpp, class ISGDataset](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/frmts/aaigrid/aaigriddataset.cpp)
