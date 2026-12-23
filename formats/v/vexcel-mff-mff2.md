---
id: vexcel-mff-mff2
name: "Vexcel MFF / MFF2"
also_known_as: ["HKV", "Multi-File Format"]
kinds: ["scientific or geospatial"]
extensions: ["hdr", "hkv"]
mime_types: []
platforms: []
developers: ["Vexcel"]
first_released: "~1995"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "versions", "samples"]
---

# Vexcel MFF / MFF2

Two formats by Vexcel for radar and other pictures, each made of several files. MFF2 was mainly for use inside Vexcel's own radar software.

## How to recognise it

MFF has a text file `.hdr` and data files with the same name and extensions such as `.x00` or `.b00`. MFF2 is a folder with a text file `attrib` and a data file `image_data`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| MFF | not found | Text header and one data file for each band | [GDAL: MFF](https://gdal.org/drivers/raster/mff.html) |
| MFF2 (HKV) | not found | A folder; its `attrib` file gives its own version as 1.1 in GDAL's example | [GDAL: MFF2](https://gdal.org/drivers/raster/mff2.html) |

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads both; whole, floating-point and complex numbers; does not write them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://gdal.org/drivers/raster/mff.html>
- [GDAL: MFF](https://gdal.org/drivers/raster/mff.html)
- [GDAL: MFF2](https://gdal.org/drivers/raster/mff2.html), with a description of the files

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

MFF2, from GDAL's description:

- `attrib` has lines such as `extent.cols = 800`. They give the size, the bits per pixel, the kind of number, the byte order, and the number of bands and how they are mixed.
- `image_data` holds the pixels without packing.
- `georef`, which can be missing, gives the corners and the map projection.
- `image_data_ovr`, which can be missing too, holds smaller copies of the picture as a TIFF file.

## Open questions and notes

- The date is an estimate. No source for it was found.

## Sources

- Date: no source
- [gdal: `doc/source/drivers/raster/mff.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/mff.rst)
- [GDAL: `mff2.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/mff2.rst)
