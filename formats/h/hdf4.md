---
id: hdf4
name: "HDF4"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["hdf", "h4"]
mime_types: []
platforms: []
developers: ["NCSA", "The HDF Group"]
first_released: "~1988"
date_basis: "estimate, with a sourced limit of >=1987"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["hdf4"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# HDF4

HDF4 is the older form of the Hierarchical Data Format, a file for scientific data. It can hold tables of numbers and pictures side by side. It comes from the National Center for Supercomputing Applications (NCSA) in the USA.

## How to recognise it

Names other tools give it: `Hierarchical Data Format (version 4)`, `application/x-hdf`.

## Versions and variants

HDF4 is replaced by [HDF5](../h/hdf5.md), which has a different structure. HDF4 files cannot be larger than 2 GB (Wikipedia).

## What opens it

| Program | What it does |
|---|---|
| the HDF4 library, by The HDF Group | reads and writes |
| GDAL | reads tables and pictures, if built with the HDF4 library |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The HDF Group](https://www.hdfgroup.org/)
- [GDAL: HDF4](https://gdal.org/en/stable/drivers/raster/hdf4.html)
- [HDF.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FHDF%2FHDF.TXT) and [HDF3_2_0.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FHDF%2FHDF3_2_0.TXT) and [HDF3_2_1.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FHDF%2FHDF3_2_1.TXT) and [HDF3_2_2.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FHDF%2FHDF3_2_2.TXT) and [HDF3_2_3.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FHDF%2FHDF3_2_3.TXT) and [HDF3_2_4.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FHDF%2FHDF3_2_4.TXT) and [HDF3_2_5.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FHDF%2FHDF3_2_5.TXT) and [HDF3_2_6.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FHDF%2FHDF3_2_6.TXT): the specification for version 3.2 of the library, January 1993, in parts, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

- [dexvert samples: hdf4](https://sembiance.com/fileFormatSamples/image/hdf4/)

## Original software

- The HDF4 library, by The HDF Group, open source

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

Work on the format began in 1987 (Wikipedia). The date of the first release was not found.

## Sources

- Date: <https://en.wikipedia.org/wiki/Hierarchical_Data_Format>
- [gdal: `doc/source/drivers/raster/hdf4.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/hdf4.rst)
- [dexvert: `src/format/image/hdf4.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/hdf4.js)
- [Wikipedia: Hierarchical Data Format](https://en.wikipedia.org/wiki/Hierarchical_Data_Format)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
