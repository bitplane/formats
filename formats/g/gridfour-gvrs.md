---
id: gridfour-gvrs
name: "Gridfour Virtual Raster Store (GVRS)"
also_known_as: ["GVRS"]
kinds: ["scientific or geospatial", "raster"]
extensions: ["gvrs"]
mime_types: []
platforms: ["any"]
developers: ["Gary W. Lucas"]
first_released: "<=2022"
date_basis: "sourced limit: the draft of the specification; 2022-11"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["second reader"]
---

# Gridfour Virtual Raster Store (GVRS)

Large grids of numbers, such as maps of height and depth for the whole Earth. The file is cut into tiles, and a program can read or change a tile without loading the rest. It belongs to Gridfour, an open library by G. W. Lucas.

## How to recognise it

The file starts with `gvrs raster` and a zero byte. Offset 12 holds the version, 1, and offset 13 the part after the dot.

## Versions and variants

The specification describes version 1.4.

## What opens it

| Program | What it does |
|---|---|
| [Gridfour](https://github.com/gwlucastrig/gridfour) | the library for Java; reads and writes |
| [gridfourc](https://github.com/gwlucastrig/gridfourc) | the same author's library for C |

## Documentation

- [GVRS file format 1.04](https://gwlucastrig.github.io/GridfourDocs/notes/GvrsFileFormat_1_04.pdf), a draft
- [Introduction to GVRS](https://gwlucastrig.github.io/GridfourDocs/notes/GVRS_Introduction.html)

## Samples

- [Release 1.0.4 of Gridfour](https://github.com/gwlucastrig/gridfour/releases/tag/v1.0.4) has ETOPO1, a map of the heights of the Earth, as GVRS files. They were not opened for this page.

## Original software

None recorded yet.

## Related formats

- [GeoTIFF](../g/geotiff.md): the usual format for such grids
- [netCDF](../n/netcdf.md): a form in which many of the source grids are given out

## Technical specification

From the draft specification. Numbers are little-endian. The start of the file:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 12 | `gvrs raster` and a zero byte |
| 12 | 1 | version, 1 |
| 13 | 1 | part of the version after the dot, 4 |
| 14 | 2 | not used |
| 16 | 4 | length of the header record |
| 20 | 1 | kind of record, 6 |
| 21 | 3 | not used |
| 24 | 16 | UUID |
| 40 | 8 | time of the last change |
| 48 | 8 | time when it was opened for writing; 0 for a closed file |
| 56 | 8 | place of the list of free space |
| 64 | 8 | place of the list of metadata |
| 72 | 8 | not used |
| 80 | 8 | place of the list of tiles |
| 88 | 16 | not used |
| 104 | 4 | rows |
| 108 | 4 | columns |
| 112 | 4 | rows in a tile |
| 116 | 4 | columns in a tile |
| 120 | 8 | not used |
| 128 | 1 | 1 if the records have a checksum |
| 129 | 1 | 1 values for points, 2 for areas, 0 not said |
| 130 | 1 | 1 plain coordinates, 2 degrees on the Earth |

After that come the limits of the area, the size of a cell and a list of the values that each cell holds. A value can be a floating-point number, a whole number of 32 or 16 bits, or a floating-point number that is stored as a whole number.

The rest of the file is a row of records, each a multiple of 8 bytes long. The tiles can stand in any order, and an empty tile needs no room. Each tile is packed for itself without loss, with Deflate or Huffman codes.

## Open questions and notes

None recorded yet.

## Sources

- [GVRS file format 1.04](https://gwlucastrig.github.io/GridfourDocs/notes/GvrsFileFormat_1_04.pdf)
- [Introduction to GVRS](https://gwlucastrig.github.io/GridfourDocs/notes/GVRS_Introduction.html)
