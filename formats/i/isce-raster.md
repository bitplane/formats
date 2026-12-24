---
id: isce-raster
name: "ISCE raster"
also_known_as: ["InSAR Scientific Computing Environment image"]
kinds: ["scientific or geospatial"]
extensions: ["xml"]
mime_types: []
platforms: ["Linux", "macOS"]
developers: ["NASA Jet Propulsion Laboratory"]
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
needs: ["date", "samples"]
---

# ISCE raster

Pictures from ISCE, a set of programs that work out how the ground has moved by comparing radar scenes. The numbers lie in a file without a header. A second file with `.xml` added to the name says how to read them.

## How to recognise it

The second file is XML and its outer element is `imageFile`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| ISCE2 | the programs themselves, with public source |
| GDAL | reads and writes |
| MintPy | reads it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ISCE2 DataAccessorPy.py](https://github.com/isce-framework/isce2/blob/b7702cfbd571681a133ebc5c3b23a10c78d52706/components/iscesys/ImageApi/DataAccessor/DataAccessorPy.py): part of the program that writes these files
- [GDAL iscedataset.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/frmts/raw/iscedataset.cpp): reader and writer, with all value types
- [MintPy readfile.py](https://github.com/insarlab/MintPy/blob/b9bc62148e0f9b592bd3344f36ab524638164590/src/mintpy/utils/readfile.py): another reader

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [ROI_PAC raster](../r/roi-pac-raster.md): the format of an older set of programs for the same work

## Technical specification

The XML file holds elements called `property`, each with a `name` and a `value`.

| Name | Meaning |
|---|---|
| `width`, `length` | columns and rows |
| `number_bands` | number of bands |
| `data_type` | type of a value, see below |
| `scheme` | `BIL`, `BIP` or `BSQ`: bands mixed by row, by pixel or not at all |
| `byte_order` | `l` for low byte first, `b` for high byte first |
| `access_mode` | how the program last opened the file |

Upper and lower case do not matter to GDAL. Two elements called `component`, named `Coordinate1` and `Coordinate2`, give the position on the map. Each has a `startingValue` and a `delta`, the first for the columns and the second for the rows.

| Type | Meaning |
|---|---|
| `BYTE`, `CHAR` | 1 byte |
| `SHORT`, `INT`, `LONG` | integers of 2, 4 and 8 bytes |
| `FLOAT`, `DOUBLE` | floats of 4 and 8 bytes |
| `CSHORT`, `CINT`, `CLONG`, `CFLOAT`, `CDOUBLE` | the same in pairs, as complex numbers |

The data file holds only the values, with the top row first.

## Open questions and notes

- ISCE2 also writes a `.vrt` file, so that GDAL can open the data without this reader.

## Sources

- Date: no source
- [ISCE2 DataAccessorPy.py](https://github.com/isce-framework/isce2/blob/b7702cfbd571681a133ebc5c3b23a10c78d52706/components/iscesys/ImageApi/DataAccessor/DataAccessorPy.py)
- [GDAL iscedataset.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/frmts/raw/iscedataset.cpp)
- [MintPy readfile.py](https://github.com/insarlab/MintPy/blob/b9bc62148e0f9b592bd3344f36ab524638164590/src/mintpy/utils/readfile.py)
