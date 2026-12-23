---
id: hdf5
name: "HDF5"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["h5", "hdf5"]
mime_types: []
platforms: []
developers: ["NCSA", "The HDF Group"]
first_released: "~1998"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["hdf5"]
opened_by: "open tool"
status: researched
needs: ["date", "specification"]
---

# HDF5

HDF5 is a file format for large sets of scientific data. A file is like a small disk, with folders and tables. Some of the tables can be pictures.

## How to recognise it

Files begin with `89 48 44 46 0D 0A 1A` (TrID).

Names other tools give it: `Hierarchical Data Format (version 5)`, `application/x-hdf`.

## Versions and variants

It replaces [HDF4](../h/hdf4.md) but is a different format. Other formats, such as NetCDF 4, are based on it (Wikipedia).

## What opens it

| Program | What it does |
|---|---|
| the HDF5 library, by The HDF Group | reads and writes |
| GDAL | reads tables as pictures |
| h5topng | separate converter |
| Pillow | recognises the file, but needs another program to read it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The HDF Group: documentation](https://portal.hdfgroup.org/documentation/)
- [GDAL: HDF5](https://gdal.org/en/stable/drivers/raster/hdf5.html)

## Samples

- [dexvert samples: hdf5](https://sembiance.com/fileFormatSamples/image/hdf5/)

## Original software

- [The HDF5 library](https://portal.hdfgroup.org/documentation/), open source

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [gdal: `doc/source/drivers`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers)
- [dexvert: `src/format/image/hdf5.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/hdf5.js)
- [pillow: `src/PIL/Hdf5StubImagePlugin.py`](https://github.com/python-pillow/Pillow/blob/293218ad059d994baf1777d882911bed6a49704a/src/PIL/Hdf5StubImagePlugin.py)
- [Wikipedia: Hierarchical Data Format](https://en.wikipedia.org/wiki/Hierarchical_Data_Format)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Hierarchical Data Format 5)
