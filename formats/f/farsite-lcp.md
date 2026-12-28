---
id: farsite-lcp
name: "FARSITE landscape file (LCP)"
also_known_as: ["FlamMap landscape file", "LANDFIRE LCP"]
kinds: ["scientific or geospatial"]
extensions: ["lcp"]
mime_types: []
platforms: ["Windows"]
developers: ["USDA Forest Service"]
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

# FARSITE landscape file (LCP)

A stack of maps that describes a piece of country for programs that work out how a wildfire spreads. It holds the height, slope and direction of the ground, the kind of fuel, the tree cover and, if known, more about the trees and the ground. FARSITE and FlamMap read it, and the American LANDFIRE project hands out maps in it.

## How to recognise it

There is no signature. The first 4-byte integer is 20 or 21, the second also 20 or 21, and the third lies between −90 and 90. The file size is 7,316 + columns × rows × maps × 2.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads and writes |
| swirl-lm | a Python reader for LANDFIRE files, written after GDAL's description |
| FarsiteCL | a command-line tool that checks an LCP file's header and size |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GDAL manual, FARSITE v.4 LCP](https://gdal.org/en/stable/drivers/raster/lcp.html): the whole header as a table, by Chris Toney
- [GDAL lcpdataset.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/frmts/raw/lcpdataset.cpp): reader and writer
- [swirl-lm landfire.py](https://github.com/google-research/swirl-lm/blob/f125d35588aed3bfce347a38ca0f0b782077cf75/swirl_lm/utility/pre_processing/landfire.py): a second reader
- [FarsiteCL LCPAnalyzer.cpp](https://github.com/jxbenoit/FarsiteCL/blob/b06abefdf5af0e59267362a436b6f93cf28337c4/LCPAnalyzer.cpp): a check of the header

## Samples

None recorded yet.

## Original software

The program for Windows was not found. Its text on GitHub says that an installer was on firelab.org, but that site didn't answer. The titles of archive.org have only a report on FlamMap, a program from the same office.

- [FARSITE for Linux, source](https://github.com/mbedward/farsite/tree/4537d60ab013fa91d0b49d8efb385ffb1b3ddd13): a version made from the program, by its description behind the one for Windows

## Related formats

None known.

## Technical specification

All numbers have the low byte first. "Int" is a 4-byte integer, "short" a 2-byte signed integer.

| Offset | Type | Meaning |
|---|---|---|
| 0 | int | 21 if there are maps of the tree crowns, 20 if not |
| 4 | int | 21 if there are maps of the ground fuel, 20 if not |
| 8 | int | latitude in degrees, negative for the south |
| 12 | 4 doubles | lowest and highest east value, lowest and highest north value, for display |
| 44 | 10 blocks of 412 bytes | figures for each map, see below |
| 4164 | int | columns |
| 4168 | int | rows |
| 4172 | 4 doubles | right, left, top and bottom edge of the map |
| 4204 | int | unit of the grid: 0 metres, 1 feet, 2 kilometres |
| 4208 | double | width of a cell |
| 4216 | double | height of a cell |
| 4224 | 10 shorts | unit of each map |
| 4244 | 10 × 256 bytes | names of the files that the maps were made from |
| 6804 | 512 bytes | description |
| 7316 | shorts | the maps |

The blocks, the units and the names all follow the order in this table:

| Map | Units |
|---|---|
| Height of the ground | 0 metres, 1 feet |
| Slope | 0 degrees, 1 percent |
| Direction of the slope | 0 GRASS numbers, 1 degrees as GRASS counts them, 2 degrees from north |
| Fuel model | 0 to 3, which say if own fuel models and a conversion file are needed |
| Tree cover | 0 classes 0 to 4, 1 percent |
| Height of the trees | 1 metres, 2 feet, 3 metres × 10, 4 feet × 10 |
| Height of the lowest branches | the same |
| Weight of the crown in its volume | 1 kg/m³, 2 lb/ft³, 3 kg/m³ × 100, 4 lb/ft³ × 1,000 |
| Duff (rotting leaves) | 1 tonnes per hectare × 10, 2 US tons per acre × 10 |
| Large dead wood | 1 if the map is there |

A block of 412 bytes holds the lowest value, the highest value, the number of different values and up to 100 of these values, all as ints. If there are more than 100 different values, the number is −1.

The first five maps are always there. Three crown maps and two ground maps follow if the header says so, which makes 5, 7, 8 or 10 maps. For each cell the shorts of all maps stand together; then comes the next cell. The rows start at the north-west corner.

The file does not say which map projection it uses. A `.prj` file beside it may do so. The value −9999 commonly stands for "no data".

## Open questions and notes

- The table in GDAL's manual is dated 14 February 2009.

## Sources

- Date: no source
- [GDAL manual, FARSITE v.4 LCP](https://gdal.org/en/stable/drivers/raster/lcp.html)
- [GDAL lcpdataset.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/frmts/raw/lcpdataset.cpp)
- [swirl-lm landfire.py](https://github.com/google-research/swirl-lm/blob/f125d35588aed3bfce347a38ca0f0b782077cf75/swirl_lm/utility/pre_processing/landfire.py)
- [FarsiteCL LCPAnalyzer.cpp](https://github.com/jxbenoit/FarsiteCL/blob/b06abefdf5af0e59267362a436b6f93cf28337c4/LCPAnalyzer.cpp)
