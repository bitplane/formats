---
id: gsc-geogrid
name: "GSC Geogrid"
also_known_as: ["Geological Survey of Canada grid"]
kinds: ["scientific or geospatial"]
extensions: []
mime_types: []
platforms: []
developers: ["Geological Survey of Canada"]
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
needs: ["date", "documentation", "original software"]
---

# GSC Geogrid

A grid of numbers over a map, used by the Geological Survey of Canada. The file is written by FORTRAN, so each row is wrapped in two lengths.

## How to recognise it

There is no signature. The first 4-byte integer is four times the second one, and the fourth is 2.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GDAL gscdataset.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/frmts/raw/gscdataset.cpp): the whole layout

## Samples

- Test files of GDAL: [fakegsc.gsc](https://github.com/OSGeo/gdal/blob/c9aa849e9a51941f02093f081deac54259fa4a31/autotest/gdrivers/data/gsc/fakegsc.gsc) (56 bytes). It was made for the test and is no real map

## Original software

Not found. The titles of archive.org were searched for the Geological Survey of Canada and for Geosoft, for programs only. The web archive's index did not answer for the maker's site, gsc.nrcan.gc.ca.

## Related formats

- [BYN geoid grid](../b/byn-geoid-grid.md): a grid by the Canadian land survey

## Technical specification

All numbers have the low byte first. The file is made of records of the same size. Each has 4 bytes with the length, columns × 4 bytes of content and 4 bytes with the length again.

First record:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | length, columns × 4 |
| 4 | 4 | columns |
| 8 | 4 | rows |
| 12 | 4 | 2; its meaning is not known |

The second record begins, after its length, with eight 4-byte floats:

| Float | Meaning |
|---|---|
| 1 | step from column to column |
| 2 | step from row to row |
| 3 | left edge |
| 6 | top edge |

The source uses only these four.

Each following record is one row of 4-byte floats, with the top row first. The value −1.0000000150474662 × 10³⁰ means that there is none.

## Open questions and notes

- One search of public code found only copies of GDAL's reader.

## Sources

- Date: no source
- [GDAL gscdataset.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/frmts/raw/gscdataset.cpp)
