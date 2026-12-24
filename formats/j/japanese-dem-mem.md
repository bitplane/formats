---
id: japanese-dem-mem
name: "Japanese height map (MEM)"
also_known_as: ["JDEM"]
kinds: ["scientific or geospatial"]
extensions: ["mem"]
mime_types: []
platforms: []
developers: ["Geographical Survey Institute of Japan"]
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
needs: ["date", "samples", "documentation"]
---

# Japanese height map (MEM)

A height map of one Japanese map sheet, written as text. It is a product of the Japanese mapping agency.

## How to recognise it

A text file that begins with a header of 1,011 bytes. Three years stand at bytes 11, 15 and 19, so each of those places reads `19` or `20` and two more digits. Every row after the header repeats the first six characters of the file.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GDAL jdemdataset.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/frmts/jdem/jdemdataset.cpp): the places of all the numbers it uses
- [GDAL manual, Japanese DEM](https://gdal.org/en/stable/drivers/raster/jdem.html): what the files are and which datum they use

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [DTED](../d/dted.md): another height map by map sheets

## Technical specification

Everything is written in digits.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 6 | probably the number of the map sheet; repeated in each row |
| 11 | 4 | a year |
| 15 | 4 | a year |
| 19 | 4 | a year |
| 23 | 3 | points in a row |
| 26 | 3 | rows |
| 29 | 7 | latitude of the lower left corner, as degrees (3), minutes (2) and seconds (2) |
| 36 | 7 | longitude of the lower left corner |
| 43 | 7 | latitude of the upper right corner |
| 50 | 7 | longitude of the upper right corner |

The source does not say what the rest of the header means, nor what the three years stand for.

The rows start at byte 1,011. Each has columns × 5 + 11 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 6 | the first six characters of the file |
| 6 | 3 | number of the row, from 1 |
| 9 | 5 each | heights in tenths of a metre |
| end | 2 | line end |

The northernmost row comes first. The positions belong to the old Tokyo datum.

## Open questions and notes

- One search of public code found no reader apart from GDAL and its copies.

## Sources

- Date: no source
- [GDAL jdemdataset.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/frmts/jdem/jdemdataset.cpp)
- [GDAL manual, Japanese DEM](https://gdal.org/en/stable/drivers/raster/jdem.html)
