---
id: sigdem
name: "SIGDEM height grid"
also_known_as: ["Scaled Integer Gridded Digital Elevation Model"]
kinds: ["scientific or geospatial"]
extensions: ["sigdem"]
mime_types: ["image/x-revolsys-sigdem"]
platforms: []
developers: ["Revolution Systems"]
first_released: "<=2018"
date_basis: "sourced limit: the date of the oldest program that has it"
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

# SIGDEM height grid

A height map that keeps each height as a whole number, for example in millimetres. The layout is so plain that a program can work out where the height for any place lies in the file and read only that. The file may be packed with gzip or put in a ZIP archive.

## How to recognise it

The first six bytes are the letters `SIGDEM`. The header has 132 bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [SIGDEM file format specification](https://github.com/revolsys/sigdem/blob/b9c5c59467ef3354120ecd3f8f9325d9f5706d97/README.md): the maker's full description
- [GDAL sigdemdataset.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/frmts/sigdem/sigdemdataset.cpp): reader and writer

## Samples

None recorded yet.

## Original software

No program by the maker was found: its [repository](https://github.com/revolsys/sigdem/tree/b9c5c59467ef3354120ecd3f8f9325d9f5706d97) holds only the description and the licence.

## Related formats

- [DTED](../d/dted.md): height tiles of the American mapping agency

## Technical specification

All numbers have the high byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 6 | `SIGDEM` |
| 6 | 2 | version, 1 |
| 8 | 4 | EPSG number of the coordinate system, or 0 |
| 12 | 16 | offset and scale for x, two doubles; not used for any data |
| 28 | 16 | offset and scale for y; not used for any data |
| 44 | 16 | offset and scale for the heights |
| 60 | 24 | lowest x, y and height, three doubles |
| 84 | 24 | highest x, y and height |
| 108 | 4 | cells in a row |
| 112 | 4 | rows |
| 116 | 16 | width and height of a cell, two doubles |
| 132 | | heights, 4-byte signed integers |

Height = offset + value ÷ scale. With a scale of 1,000 the values are in millimetres. The value −2,147,483,648 means that the height is unknown.

The southernmost row comes first and each row runs from west to east. A position in the file stands for the lower left corner of its cell.

If the coordinate system has no EPSG number, a `.prj` file beside the grid describes it.

## Open questions and notes

- The limit for the year is the date of the first specification in the public repository.
- One search of public code found no reader apart from GDAL.

## Sources

- [SIGDEM file format specification](https://github.com/revolsys/sigdem/blob/b9c5c59467ef3354120ecd3f8f9325d9f5706d97/README.md)
- [GDAL sigdemdataset.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/frmts/sigdem/sigdemdataset.cpp)
