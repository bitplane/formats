---
id: roi-pac-raster
name: "ROI_PAC raster"
also_known_as: ["Repeat Orbit Interferometry Package files", "RMG file"]
kinds: ["scientific or geospatial"]
extensions: ["slc", "int", "amp", "cor", "hgt", "unw", "msk", "trans", "dem", "flg", "raw", "rsc"]
mime_types: []
platforms: ["Linux", "Unix"]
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
needs: ["date", "original software"]
---

# ROI_PAC raster

Files of ROI_PAC, a set of programs that compare two radar scenes of the same place to find its shape or how it has moved. The numbers lie in a file without a header. A text file with `.rsc` added to the name gives the size and position. The extension of the first file says what kind of numbers it holds.

## How to recognise it

A pair of files, `name` and `name.rsc`. The second is text and has lines that start with `WIDTH` and `FILE_LENGTH`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads and writes, except `.raw` |
| MintPy | reads it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GDAL roipacdataset.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/frmts/raw/roipacdataset.cpp): value type and band order for each extension
- [MintPy readfile.py](https://github.com/insarlab/MintPy/blob/b9bc62148e0f9b592bd3344f36ab524638164590/src/mintpy/utils/readfile.py): a second reader
- [WikiRoiPac, output files](https://faculty.washington.edu/dasc/WikiRoiPac/output): what the programs write, by extension

## Samples

- Test files of GDAL: [srtm.dem](https://github.com/OSGeo/gdal/blob/c9aa849e9a51941f02093f081deac54259fa4a31/autotest/gdrivers/data/roipac/srtm.dem) (240 bytes), [srtm.dem.rsc](https://github.com/OSGeo/gdal/blob/c9aa849e9a51941f02093f081deac54259fa4a31/autotest/gdrivers/data/roipac/srtm.dem.rsc) (650 bytes)

## Original software

Not found. The titles of archive.org were searched for the program's name. The web archive's index of roipac.org has no saved package.

## Related formats

- [ISCE raster](../i/isce-raster.md): the format of a newer set of programs

## Technical specification

The numbers have the low byte first, and the top row comes first.

| Extension | Content of a cell | Bands |
|---|---|---|
| `.slc`, `.int` | complex number, two 4-byte floats | 1 |
| `.amp` | strength of both scenes, two 4-byte floats | 2, mixed by pixel |
| `.cor`, `.hgt`, `.unw`, `.msk`, `.trans` | 4-byte floats | 2, mixed by row |
| `.dem` | 2-byte signed integer, a height | 1 |
| `.flg` | 1 byte | 1 |
| `.raw` | radar echoes as pairs of bytes | not read by GDAL |

"Mixed by row" means that a whole row of the first band is followed by the same row of the second. The first band is normally the strength and the second the value people want: phase, height or likeness of the scenes.

The `.rsc` file has a word and a value on each line, separated by spaces.

| Word | Meaning |
|---|---|
| `WIDTH`, `FILE_LENGTH` | columns and rows |
| `X_FIRST`, `Y_FIRST` | upper left corner |
| `X_STEP`, `Y_STEP` | step from cell to cell |
| `PROJECTION` | `LL` for latitude and longitude, or `UTM` with the zone |
| `DATUM` | for example `WGS84` |
| `Z_OFFSET`, `Z_SCALE` | offset and factor for the values |

The programs add many more lines on the radar and the flight path.

## Open questions and notes

- For UTM the file does not say whether the zone lies north or south of the equator.

## Sources

- Date: no source
- [GDAL roipacdataset.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/frmts/raw/roipacdataset.cpp)
- [MintPy readfile.py](https://github.com/insarlab/MintPy/blob/b9bc62148e0f9b592bd3344f36ab524638164590/src/mintpy/utils/readfile.py)
- [WikiRoiPac, output files](https://faculty.washington.edu/dasc/WikiRoiPac/output)
