---
id: nlaps-ndf
name: "NLAPS Data Format (NDF)"
also_known_as: ["National Landsat Archive Production System format"]
kinds: ["raster", "scientific or geospatial"]
extensions: ["h1", "hd", "i1", "i2", "i3", "i4", "i5", "i6", "i7"]
mime_types: []
platforms: []
developers: ["US Geological Survey, EROS Data Center"]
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

# NLAPS Data Format (NDF)

A form in which the US Geological Survey gave out Landsat satellite scenes. A text file describes the scene, and each band lies in a file of its own without a header.

## How to recognise it

The text file starts with `NDF_REVISION=` and its last line is `END_OF_HDR;`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads it |
| CATALYST Professional | reads it (a commercial program) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GDAL ndfdataset.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/frmts/raw/ndfdataset.cpp): the lines it uses
- [CATALYST manual, NDF](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/gdb3N246.html): a list of the files that belong to one scene

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Landsat FAST-L7A](../l/landsat-fast-l7a.md): another form for Landsat scenes, which this one seems to have replaced for a time

## Technical specification

Each line of the text file is a word, `=`, a value and `;`. If a line has several values, commas separate them. GDAL knows files with revision 0 and 2.

| Word | Meaning |
|---|---|
| `PIXELS_PER_LINE`, `LINES_PER_DATA_FILE` | columns and rows |
| `BITS_PER_PIXEL`, `PIXEL_FORMAT` | GDAL takes only `8` and `BYTE` |
| `NUMBER_OF_BANDS_IN_VOLUME` | number of bands |
| `BAND1_FILENAME` and so on | file of each band |
| `BAND1_NAME`, `BAND1_WAVELENGTHS` | which band it is |
| `BAND1_RADIOMETRIC_GAINS/BIAS` | factor and offset that turn a value into brightness |
| `USGS_PROJECTION_NUMBER`, `USGS_MAP_ZONE`, `HORIZONTAL_DATUM` | map projection |
| `UPPER_LEFT_CORNER` and the other three corners | position |

If there is no file name for a band, GDAL takes the name of the text file with `.I1`, `.I2` and so on.

A band file holds one byte per pixel, row by row, with the top row first.

## Open questions and notes

- CATALYST's manual says that a scene can also come with a height map, which it does not read.
- GDAL's source gives the extension of the text file as `.H1`; CATALYST's manual says `.hd`.

## Sources

- Date: no source
- [GDAL ndfdataset.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/frmts/raw/ndfdataset.cpp)
- [CATALYST manual, NDF](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/gdb3N246.html)
