---
id: mapinfo-multi-resolution-raster
name: "MapInfo Multi-Resolution Raster"
also_known_as: ["MRR", "Pitney Bowes Multi-Resolution Raster", "Precisely Multi-Resolution Raster"]
kinds: ["scientific or geospatial", "raster"]
extensions: ["mrr"]
mime_types: []
platforms: ["Windows", "Linux"]
developers: ["Pitney Bowes", "Precisely"]
first_released: "<=2015"
date_basis: "sourced limit: priority date of the patent that describes it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "software that opens it", "MIME type"]
---

# MapInfo Multi-Resolution Raster

A raster format for maps: height grids, land cover classes and air photos of almost any size, stored in tiles with smaller copies for zooming. It comes from the makers of MapInfo Pro. One file can also hold several fields and a history of changes.

## How to recognise it

Ending `.mrr`. The patent says that the first cluster of the file has "an identification code", but not which one.

## Versions and variants

An ordinary file has one cell size for all tiles of the base level. A later extension, called multi-resolution tiles in the patent, lets each tile have its own coarser cell size.

## What opens it

| Program | What it does |
|---|---|
| [MapInfo MRR driver for GDAL](https://du8h850wz9371.cloudfront.net/product-downloads/mapinfo-pro/sdks/MRR_GDAL_MAY2022/mrr.pdf) | reads the first field, with all changes applied; needs the maker's closed library, on 64-bit Windows and Linux |
| [FME](https://docs.safe.com/fme/2021.2/html/FME_Desktop_Documentation/FME_ReadersWriters/mrr/mrr.htm) | reads it on 64-bit Windows and Linux (closed) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [US patent 9877031](https://patents.google.com/patent/US9877031), Pitney Bowes, filed in 2016 with a priority date of 29 April 2015: how the file is built, without a table of bytes
- [MapInfo MRR, GDAL driver](https://du8h850wz9371.cloudfront.net/product-downloads/mapinfo-pro/sdks/MRR_GDAL_MAY2022/mrr.pdf), Precisely: what a file can hold and what the driver leaves out
- [Pitney Bowes Multi-Resolution Raster (MRR) reader](https://docs.safe.com/fme/2021.2/html/FME_Desktop_Documentation/FME_ReadersWriters/mrr/mrr.htm) in the manual of FME: a short overview
- [Spectrum Spatial guide](https://archive.org/details/manualzilla-id-5893603), 2015, archive.org: the maker's map server reads `.mrr` files, on 64-bit Windows and some Linux systems

## Samples

None recorded yet.

## Original software

MapInfo Pro Advanced. Its SDK has the library that the GDAL driver needs.

## Related formats

- [Vertical Mapper NWT grid](../v/vertical-mapper-nwt-grid.md): another grid format used in MapInfo Pro

## Technical specification

Everything here is from the patent, which describes the "preferred embodiment". Real files may differ, and no reader was found whose source shows the bytes.

### The container

The file is a small file system with 64-bit numbers. It holds many sub-files, which have numbers and no names. Space is given out in blocks; one passage says clusters of 128 bytes, the next says blocks of 64 bytes. The first cluster is the root: an identification code and the settings of the container. The first sub-file is the master file table, with a record of 128 bytes for each sub-file. A sub-file may lie in several pieces, and a chain of pairs lists the runs of clusters that it occupies. Another chain lists the free clusters.

Sub-files can be packed with LZ77 or LZMA. Small ones are packed whole. Large ones are cut into pages, and each page is a sub-file of its own.

### The raster

| Part | What it is |
|---|---|
| Raster | origin, cell size, tile size, coordinate system |
| Field | one kind of data with one data type, and one or more bands. A photo is usually three bands of one byte |
| Event | data that was added at one moment: a change in a window, or a new version of the whole grid |
| Level | the base level, and smaller copies above it, each with half the resolution of the one before, down to a tile with a single cell |
| Tile map | for each level: which tiles exist, and in which sub-file. Empty tiles are not stored |
| Tile | a sub-file with a header, a mask of valid, empty and null cells, and a block of data for each band |

Tiles are usually square, with a side that is a power of 2 and divisible by 16, such as 256 or 1024. Cells can have 1, 2 or 4 bits, or be integers or floating point numbers. Classes and texts are stored as numbers with a table.

Number data is packed without loss (LZ77 or LZMA), sometimes after scaling or after storing the difference from a predicted value. Photos can be stored plain, packed without loss (the patent names PNG), or packed with loss (JPEG).

With multi-resolution tiles, the cell size of a tile must be a whole multiple of the base cell size and must divide the tile evenly. With tiles of 900x900 cells of 5 m, cells of 10, 15, 30, 60, 90 and 180 m are possible, but not 70 or 120 m.

## Open questions and notes

- The identification code, the order of the fields in every header and the byte order are not known.
- The driver of GDAL comes with its source, but needs the closed library; that source was not opened.

## Sources

- Date: [US patent 9877031](https://patents.google.com/patent/US9877031), priority date
- [MapInfo MRR, GDAL driver](https://du8h850wz9371.cloudfront.net/product-downloads/mapinfo-pro/sdks/MRR_GDAL_MAY2022/mrr.pdf)
- [Pitney Bowes Multi-Resolution Raster (MRR) reader](https://docs.safe.com/fme/2021.2/html/FME_Desktop_Documentation/FME_ReadersWriters/mrr/mrr.htm)
- [Spectrum Spatial guide](https://archive.org/details/manualzilla-id-5893603)
