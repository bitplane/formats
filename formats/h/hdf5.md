---
id: hdf5
name: "HDF5"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["h5", "hdf5"]
mime_types: []
platforms: []
developers: []
first_released: "~1998"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["hdf5"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# HDF5

No description yet.

## How to recognise it

Names other tools give it: `Hierarchical Data Format (version 5)`, `Hierarchical Data Format 5`, `application/x-hdf`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Pillow | identifies only |
| GDAL | decodes the picture |
| h5topng | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://en.wikipedia.org/wiki/Hierarchical_Data_Format>

## Samples

- [dexvert samples: hdf5](https://sembiance.com/fileFormatSamples/image/hdf5/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- counted as read by Pillow, which only names the file

## Sources

- Date: no source
- [gdal: `doc/source/drivers`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers)
- [dexvert: `src/format/image/hdf5.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/hdf5.js)
- [pillow: `src/PIL/Hdf5StubImagePlugin.py`](https://github.com/python-pillow/Pillow/blob/293218ad059d994baf1777d882911bed6a49704a/src/PIL/Hdf5StubImagePlugin.py)
