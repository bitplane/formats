---
id: erdas-imagine-raw
name: "ERDAS IMAGINE raw header"
also_known_as: ["Erdas Imagine Raw", "EIR", "ERDAS RAW"]
kinds: ["raster", "scientific or geospatial"]
extensions: ["raw", "bl", "bqw", "blw", "bpw"]
mime_types: []
platforms: ["Windows"]
developers: ["ERDAS"]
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

# ERDAS IMAGINE raw header

A small text file that tells a program how to read a picture without a header. ERDAS IMAGINE, a program for satellite pictures, made it so that raw pictures from elsewhere could be opened. The text file is itself called the "raw" file; the pixels lie in a second file.

## How to recognise it

The first line is `IMAGINE_RAW_FILE`, and `END_RAW_FILE` ends the header.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads it |
| raster | a package for R that writes it |
| FME | reads and writes it (a commercial program) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GDAL eirdataset.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/frmts/raw/eirdataset.cpp): all words it knows and their default values
- [raster, hdrErdasRaw.R](https://github.com/rspatial/raster/blob/df9ddb42429cdd68f213bc5d727db948519760bd/R/hdrErdasRaw.R): writer
- [FME manual, ERDAS RAW](https://docs.safe.com/fme/2017.1/html/FME_Desktop_Documentation/FME_ReadersWriters/erdasraw/quick_facts_erdasraw.htm): extensions and pixel types

## Samples

None recorded yet.

## Original software

- [ERDAS IMAGINE 8.4](https://archive.org/details/1999-erdas-imagine-8-4): 1999

It was not opened for this page.

## Related formats

- [ERDAS Imagine IMG](../e/erdas-imagine-img.md): the program's own format
- [ERDAS LAN/GIS](../e/erdas-lan-gis.md): the older format of the same maker
- [ENVI labelled raster](../e/envi-labelled-raster.md): the same idea by another maker

## Technical specification

Each line has a word and a value.

| Word | Meaning | If missing |
|---|---|---|
| `WIDTH`, `HEIGHT` | size in pixels | needed |
| `NUM_LAYERS` | number of bands | 1 |
| `PIXEL_FILES` | name of the file with the pixels | name of the header without its extension |
| `FORMAT` | `BIL`, `BIP` or `BSQ` | `BIL` |
| `DATATYPE` | type of a value, see below | `U8` |
| `BYTE_ORDER` | a value that starts with `L` (such as `LSB`) or `I` means low byte first, `M` (such as `MSB`) high byte first | high byte first |
| `DATA_OFFSET` | bytes to skip at the start of the pixel file | 0 |

`BIL` stores one row of the first band, then the same row of the next band, and so on. `BIP` stores all bands of a pixel together. `BSQ` stores one whole band after another.

| Type | Meaning |
|---|---|
| `U1`, `U2`, `U4`, `U8`, `U16`, `U32` | whole numbers without a sign, by number of bits |
| `S16`, `S32` | whole numbers with a sign |
| `F32`, `F64` | floats |

A world file beside the header can give the position on the map.

## Open questions and notes

- The R package writes `DATA_TYPE` and GDAL accepts that spelling as well.
- GDAL reads `U1`, `U2` and `U4` as if each value took a whole byte. Its manual also lists complex numbers, but its source has no word for them.
- A remark in the R package warns that some programs ignore `PIXEL_FILES` and expect the pixels in a file with the name of the header but no extension. FME does this.

## Sources

- Date: no source
- [GDAL eirdataset.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/frmts/raw/eirdataset.cpp)
- [raster, hdrErdasRaw.R](https://github.com/rspatial/raster/blob/df9ddb42429cdd68f213bc5d727db948519760bd/R/hdrErdasRaw.R)
- [FME manual, ERDAS RAW](https://docs.safe.com/fme/2017.1/html/FME_Desktop_Documentation/FME_ReadersWriters/erdasraw/quick_facts_erdasraw.htm)
