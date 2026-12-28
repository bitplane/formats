---
id: esri-file-geodatabase
name: "Esri file geodatabase (GDB)"
also_known_as: ["FileGDB", "FGDB", ".gdb folder"]
kinds: ["scientific or geospatial", "vector", "raster"]
extensions: ["gdb", "gdbtable", "gdbtablx", "gdbindexes", "atx", "spx"]
mime_types: []
platforms: ["Windows", "Linux"]
developers: ["Esri"]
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

# Esri file geodatabase (GDB)

A folder of files that holds the maps of the ArcGIS programs: tables with points, lines and areas, and aerial pictures cut into blocks. The layout given here was worked out by others from the files.

## How to recognise it

A folder with the ending `.gdb` and files such as `a00000001.gdbtable` and `a00000001.gdbtablx`. A `.gdbtable` file begins with the number 3 or 4 (4 bytes, low byte first), and at 12 stands 5.

## Versions and variants

| Number at 0 of a `.gdbtable` | Meaning |
| --- | --- |
| 3 | rows are counted with 32 bits, the usual kind |
| 4 | with 64 bits, from ArcGIS Pro 3.2 |

The section with the fields has a number of its own: 3 for version 9 of ArcGIS, 4 for version 10, 6 for the new kinds of ArcGIS Pro 3.2.

## What opens it

| Program | What it does |
|---|---|
| [GDAL](https://gdal.org/) | reads and writes the drawings, reads the pictures |
| QGIS | shows it, by way of GDAL |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FGDB-Spec](https://github.com/rouault/dump_gdbtable/wiki/FGDB-Spec): description worked out from files
- GDAL, [filegdbtable.cpp](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/ogr/ogrsf_frmts/openfilegdb/filegdbtable.cpp): code of the reader for tables
- GDAL, [gdalopenfilegdbrasterband.cpp](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/ogr/ogrsf_frmts/openfilegdb/gdalopenfilegdbrasterband.cpp): code of the reader for pictures
- GDAL, [openfilegdb.rst](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/vector/openfilegdb.rst): what its driver can do, with the index of a column (`.atx`) and of places on the map (`.spx`)
- Esri, [a geodatabase that appears as a folder](https://support.esri.com/en-us/knowledge-base/problem-a-file-geodatabase-appears-as-a-folder-in-arcgi-000028278): a geodatabase that has lost its files `gdb` or `timestamps` is no longer recognised

## Samples

None recorded yet.

## Original software

- ArcGIS

## Related formats

- [Shapefile](../s/shapefile.md), the older format of the maker
- [Esri Compact Cache](../e/esri-compact-cache.md)
- [ArcGIS map document](../a/arcgis-map-document.md): the map that shows such data
- [Shapefile](../s/shapefile.md): the older store for map data

## Technical specification

Numbers have the low byte first. A **varuint** is a whole number of any length: the lower 7 bits of each byte count, lowest part first, and the highest bit is set in all bytes but the last. A **varint** is the same with a sign: bit 6 of the first byte means minus, so this byte has only 6 bits of the value.

**The files.** Each table has a number, written with 8 hexadecimal digits: `.gdbtable` holds the rows, `.gdbtablx` tells where they are. `.gdbindexes` is about the indexes of the table, `.atx` is an index for a column and `.spx` one for the places on the map. Table 1 (`GDB_SystemCatalog`) has the names of all tables.

**`.gdbtablx`:**

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | 3 or 4, as in the `.gdbtable` |
| 4 | 4 | number of blocks b. A block has 1024 places |
| 8 | 4 | kind 3: number of rows, with deleted ones |
| 12 | 4 | size s of a place: 4, 5 or 6 bytes |
| 16 | b × 1024 × s | places of the rows in the `.gdbtable`, 0 for a deleted row |

Behind it, for kind 3, are four numbers of 4 bytes. If the first isn't 0, a list of bits follows that tells which blocks are there: an empty block is left out of the file.

**`.gdbtable`, head of 40 bytes:**

| Offset | Size | Kind 3 | Kind 4 |
| --- | --- | --- | --- |
| 0 | 4 | 3 | 4 |
| 4 | 4 | number of rows | 1 if there are deleted rows |
| 8 | 4 | size of the largest row or of the fields | the same |
| 12 | 4 | 5 | 5 |
| 16 | 8 | not known | number of rows |
| 24 | 8 | size of the file | the same |
| 32 | 8 | place of the fields | the same |

**The fields:**

| Size | Meaning |
| --- | --- |
| 4 | size, without this number |
| 4 | version |
| 4 | bits 0 to 7 kind of drawing: 0 none, 1 point, 2 points, 3 lines, 4 areas, 9 bodies. Bit 8: texts are UTF-8, otherwise UTF-16. Bit 30: with measures, bit 31: with heights |
| 2 | number of fields |

Then for each field: length of the name (1) and the name in UTF-16, length of a second name (1) and that name, kind (1), and data that depends on the kind.

| Kind | Content | Kind | Content |
| --- | --- | --- | --- |
| 0 | whole number, 2 bytes | 7 | drawing |
| 1 | whole number, 4 bytes | 8 | bytes |
| 2 | float, 4 bytes | 9 | picture |
| 3 | float, 8 bytes | 10, 11 | identifier, 16 bytes |
| 4 | text | 12 | XML |
| 5 | date, 8-byte float, days since 30 December 1899 | 13 | whole number, 8 bytes |
| 6 | number of the row, not stored in the row | 14 to 16 | date, time, date with zone |

The data for the most frequent kinds:

- Numbers and dates: width (1), flags (1), length of a preset value (1) and the value.
- Text: longest length (4), flags (1), and if bit 2 of the flags is set, a varuint with the length of a preset value and the value.
- Bit 0 of the flags means that the value can be missing.

**Data of a drawing field:** 0 (1), flags (1), length of the text for the map system in bytes (2), the text in UTF-16, a byte with bit 1 for measures and bit 2 for heights, then 8-byte floats:

1. x start, y start, scale for both
2. with measures: start and scale
3. with heights: start and scale
4. tolerance for x and y, for measures and for heights, the last two only if there are any
5. the edges: least x, least y, greatest x, greatest y, then least and greatest height, then least and greatest measure, if there are any

A 0 (1), the number of index grids (4) and an 8-byte float for each grid end it.

**A row:** its size without this number (4), then a bit for each field that can be missing, in the order of the fields, lowest bit first, 1 for "missing". Then the values. Texts, bytes and drawings have their length in front, as a varuint.

**A drawing** after its length:

- kind (varuint): 1 point, 8 points, 3 lines, 5 areas; other numbers for forms with heights, measures or curves
- **Point:** x and y as varuint. Coordinate = (value − 1) / scale + start. The value 0 stands for an empty point.
- **Lines and areas:** number of all points, number of parts, the box (least x, least y, width, height: value / scale, the first two + start), then the number of points of each part except the last. All are varuint. Then x and y of each point as varint: each is the difference to the point before, over all parts, and the first counts from 0. Coordinate = sum / scale + start. Heights follow in the same way for all points together.
- In areas a ring that runs clockwise is an outer edge, one that runs the other way is a hole. It belongs to the outer ring before it.

**Pictures** lie in further tables with the name of the picture at the end. `fras_bnd_` has a row for each colour band: `band_width`, `band_height`, `block_width`, `block_height`, the place on the map, and `band_types`:

| Bits of `band_types` | Meaning |
| --- | --- |
| 8 to 15 | packing: 0 none, 4 zlib, 8 JPEG, 12 JPEG 2000 |
| 16, 17 | 0 without sign, 1 with sign, 2 float |
| 19 to 25 | bits for each pixel, 1 to 64. With 64 and 0 in the bits before it is a float |

`fras_blk_` has the blocks. `block_key` is a text of hexadecimal digits: `0000`, band (4), size step (2, 0 for the full size), row (4), column (4), with a `-` in front of a negative row or column. `block_data` has the pixels:

- Without packing and with zlib: the pixels row by row, **high byte first**, or packed into bytes from the highest bit on. A map with one bit for each pixel can follow, which tells what is valid.
- JPEG and JPEG 2000: a byte, then the picture. If the byte is 0xFE (JPEG) or 0xFF (JPEG 2000), 4 bytes with the size of the picture come first, and the map follows the picture, packed with zlib.
- A missing block has no valid pixels.

## Open questions and notes

- Curves, bodies, the index files (`.gdbindexes`, `.atx`, `.spx`) and the raster field in the main table are in the description but not on this page.
- The two sources disagree on the byte in front of the floats: the description gives bit 1 to heights and bit 2 to measures, GDAL's code the other way round. The table follows the code, and the description's own example for picture fields fits the code too.

## Sources

- Date: no source
- [FGDB-Spec](https://github.com/rouault/dump_gdbtable/wiki/FGDB-Spec)
- [filegdbtable.cpp](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/ogr/ogrsf_frmts/openfilegdb/filegdbtable.cpp)
- [gdalopenfilegdbrasterband.cpp](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/ogr/ogrsf_frmts/openfilegdb/gdalopenfilegdbrasterband.cpp)
- [openfilegdb.rst](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/vector/openfilegdb.rst)
- <https://support.esri.com/en-us/knowledge-base/problem-a-file-geodatabase-appears-as-a-folder-in-arcgi-000028278>
