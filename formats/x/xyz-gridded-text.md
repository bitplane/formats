---
id: xyz-gridded-text
name: "XYZ gridded text"
also_known_as: ["ASCII gridded XYZ"]
kinds: ["scientific or geospatial"]
extensions: ["xyz", "txt", "csv"]
mime_types: []
platforms: []
developers: []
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
needs: ["date", "samples", "specification"]
---

# XYZ gridded text

A text file with one point on each line: east, north and a value such as the height. The points lie on an even grid, so a program can turn them into a map. Many land surveys give out height data like this. There is no single maker and no standard.

## How to recognise it

Lines of three or more numbers, separated by a space, a comma, a semicolon or a tab. The first number grows by an even step from line to line while the second stays the same.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GDAL manual, ASCII Gridded XYZ](https://gdal.org/en/stable/drivers/raster/xyz.html): what the program accepts
- [GDAL xyzdataset.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/frmts/xyz/xyzdataset.cpp): how it works out the grid

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Arc/Info ASCII Grid](../a/arc-info-ascii-grid.md): a text grid that has a header and stores only the values
- [XYZ (RPG Maker)](../x/xyz-rpg-maker.md): a game picture format with the same extension

## Technical specification

What follows is what GDAL accepts, since nobody has set a standard.

- Lines at the start that begin with `/` are comments.
- A line with names may come first. GDAL looks for `x`, or a name that starts with `lon` or `east`; for `y`, or `lat` or `north`; and for `z`, `alt` or `height`. Without such a line the first three columns are x, y and the value.
- Every other line is one point. It gives the middle of a cell, not its corner.
- The steps between the points must be even in each direction.
- Normally all points with the same y stand together, with x growing. Rows may go from north to south or from south to north. Since version 3.2.1 GDAL also takes files where all points with the same x stand together, if none is missing.

GDAL picks the number type from the values: bytes, 2-byte or 4-byte integers, or floats.

## Open questions and notes

- The text does not say which map projection the numbers belong to, or in which unit the values are.
- GDAL leaves files with the extension `.gra` and files that start with `DSAA` (a Surfer grid) to its other readers.

## Sources

- Date: no source
- [GDAL manual, ASCII Gridded XYZ](https://gdal.org/en/stable/drivers/raster/xyz.html)
- [GDAL xyzdataset.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/frmts/xyz/xyzdataset.cpp)
