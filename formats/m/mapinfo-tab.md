---
id: mapinfo-tab
name: "MapInfo table"
also_known_as: ["MapInfo native format", "MapInfo TAB"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["tab", "map", "dat", "id", "ind"]
mime_types: []
platforms: []
developers: ["MapInfo", "Precisely"]
first_released: "<=1999"
date_basis: "sourced limit: copyright line of the MITAB reader"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples", "platform"]
---

# MapInfo table

The working format of MapInfo, a program for maps and geographic data. A table is a set of files with one name: a short text file with the ending `.tab`, the shapes in a `.map` file and their properties in a `.dat` file. For exchange with other programs MapInfo has a text format, [MapInfo Interchange Format](../m/mapinfo-mif-mid.md).

## How to recognise it

- The `.tab` file is text and begins with `!table`, followed by a line `!version` and a number
- The `.map` file has the number 42424242 at offset 256, as four bytes `B2 57 87 02`
- The files belong together: `.tab`, `.dat`, and for tables with shapes `.map` and `.id`. Indexed tables also have `.ind`

## Versions and variants

The `!version` line has a number such as 100, 300, 450, 650, 800 or 900. Later versions add kinds of shapes with room for more points; the older shapes stay as they are.

| Version | What is new in the `.map` file |
|---|---|
| 300 | points, lines, regions, arcs, texts, rectangles, ellipses |
| 450 | regions and lines with up to 1,048,575 points instead of 32,767 |
| 650 | groups of points; collections |
| 800 | regions, lines, point groups and collections without these limits |

Instead of `Type NATIVE`, a `.tab` file may say `Type DBF`, with the properties in a dBASE file, or `Type ACCESS`, which MITAB doesn't read. `Type LINKED` is read like a normal table.

## What opens it

| Program | What it does |
|---|---|
| [GDAL](https://gdal.org/en/stable/drivers/vector/mitab.html) | reads and writes the tables, with its driver "MapInfo File" |
| [FME](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/mapinfo_efal/mapinfo_efal.htm) | commercial converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [mitab_mapheaderblock.cpp](https://github.com/OSGeo/gdal/blob/d9e7fa1d62b59ead99e2ed80ad85f69f34937e52/ogr/ogrsf_frmts/mitab/mitab_mapheaderblock.cpp), [mitab_mapobjectblock.cpp](https://github.com/OSGeo/gdal/blob/d9e7fa1d62b59ead99e2ed80ad85f69f34937e52/ogr/ogrsf_frmts/mitab/mitab_mapobjectblock.cpp), [mitab_mapcoordblock.cpp](https://github.com/OSGeo/gdal/blob/d9e7fa1d62b59ead99e2ed80ad85f69f34937e52/ogr/ogrsf_frmts/mitab/mitab_mapcoordblock.cpp), [mitab_tooldef.cpp](https://github.com/OSGeo/gdal/blob/d9e7fa1d62b59ead99e2ed80ad85f69f34937e52/ogr/ogrsf_frmts/mitab/mitab_tooldef.cpp) and [mitab_datfile.cpp](https://github.com/OSGeo/gdal/blob/d9e7fa1d62b59ead99e2ed80ad85f69f34937e52/ogr/ogrsf_frmts/mitab/mitab_datfile.cpp), the reader MITAB in GDAL, by Daniel Morissette and others
- [GDAL's page on the driver](https://gdal.org/en/stable/drivers/vector/mitab.html)

## Samples

None recorded yet.

## Original software

MapInfo Professional.

## Related formats

- [MapInfo workspace](../m/mapinfo-workspace.md), the maps and layouts made from such tables
- [MapInfo Geoset](../m/mapinfo-geoset.md), a list of such tables with the way to show them
- [MapInfo Interchange Format](../m/mapinfo-mif-mid.md), the text format of the same program
- [MapInfo Multi-Resolution Raster](../m/mapinfo-multi-resolution-raster.md), grids and pictures of MapInfo
- [Vertical Mapper NWT grid](../v/vertical-mapper-nwt-grid.md), grids of an extension for MapInfo

## Technical specification

The layout comes from MITAB, the reader inside GDAL. All numbers in the binary files have the lowest byte first. In the tables, i16 and i32 are signed whole numbers, u8 is a byte and f64 is a floating point number of eight bytes.

**The `.tab` file** has the lines `!table`, `!version`, `!charset`, then `Definition Table`, `Type NATIVE Charset "..."` and `Fields n`, followed by one line for each field: name, type (`Char (n)`, `Integer`, `SmallInt`, `LargeInt`, `Decimal (n,d)`, `Float`, `Date`, `Time`, `DateTime`, `Logical`) and perhaps `Index n`.

**The `.dat` file** is built like a dBASE file: a head of 32 bytes, 32 bytes for each field, then the records. The head holds the number of records at offset 4 (i32), the start of the records at 8 (i16) and the size of a record at 10 (i16). The first byte of a record says whether it is deleted. Whole numbers and floating point numbers are stored in binary form, and the head then calls them text fields of 2, 4 or 8 bytes. Only the `.tab` file has their true type. A date is a year (i16), a month and a day (one byte each).

**The `.id` file** is a list of i32. The number at position (n - 1) x 4 is the place of the shape of record n in the `.map` file, or 0 if it has none.

**The `.map` file** consists of blocks. The first bytes of a block, i16, give its kind; only the head has no such number.

| Kind | Block |
|---|---|
| 0 | head |
| 1 | index of places |
| 2 | shapes |
| 3 | coordinates |
| 4 | free |
| 5 | pens, brushes, fonts and symbols |

Head:

| Offset | Type | Contents |
|---|---|---|
| 0 | u8, repeated | length of a shape, for each kind of shape (without bit 7). Bit 7 is set if the shape has data in a coordinate block |
| 256 | i32 | 42424242 |
| 260 | i16 | version of the `.map` file |
| 262 | i16 | size of a block, 512 or more |
| 264 | f64 | factor from coordinates to units of distance |
| 272 | 4 x i32 | smallest x and y, largest x and y |
| 304 | i32 | first index block |
| 308 | i32 | first free block |
| 312 | i32 | first block of pens and so on |
| 316 | 4 x i32 | number of points, lines, regions, texts |
| 332 | i32 | size of the largest coordinate data |
| 350 | u8 | unit of distance |
| 351 | u8 | depth of the index |
| 352 | u8 | number of decimal places |
| 353 | u8 | quadrant of the origin |
| 354 | u8 | whether the x axis is reversed |
| 355 | u8 | highest kind in the list of lengths |
| 356 | 4 x u8 | number of pens, brushes, symbols, fonts |
| 360 | u8 | number of blocks of pens and so on |
| 362 | i16 | datum, from version 500 |
| 365 | 3 x u8 | projection, ellipsoid, unit |
| 368 | 2 x f64 | scale of x and y |
| 384 | 2 x f64 | shift of x and y |
| 400 | 6 x f64 | values for the projection |
| 448 | 8 x f64 | shift of the datum and further values |

Coordinates in the file are whole numbers. The map coordinate is (number - shift) / scale. In quadrants 2, 3 and 0, x is -(number + shift) / scale instead, and so is y in quadrants 3, 4 and 0. In files of version 100 the scale is 10 to the power of the decimal places, with no shift.

A block of shapes starts with kind (i16), number of bytes used after the first 20 (i16), centre x and y (i32 each) and the first and last coordinate block (i32 each). The shapes follow. Each has a kind (u8), its record number (i32) and the data below. If one of the two highest bits of the record number is set, the shape is deleted.

Each kind of shape has two forms, with numbers next to each other. In the first (the lower number), coordinates are i16 and count from the centre of the block; in the other they are i32.

| Kinds | Shape | Data |
|---|---|---|
| 1, 2 | point | x, y, u8 symbol |
| 4, 5 | line | two points, u8 pen |
| 7, 8 | polyline | position, size, label point, box, u8 pen |
| 10, 11 | arc | start and end angle (i16), box of the whole ellipse, box of the arc, u8 pen |
| 13, 14 | region | as a polyline, with the number of parts after the size and a u8 brush at the end |
| 16, 17 | text | position (i32), length (i16), alignment, angle in tenths of a degree and style (i16 each), text colour and background (3 bytes each: red, green, blue), end of the label line, height, u8 font, box, u8 pen |
| 19, 20 | rectangle | box, u8 pen, u8 brush |
| 22, 23 | rectangle with round corners | width and height of the corners, box, u8 pen, u8 brush |
| 25, 26 | ellipse | box, u8 pen, u8 brush |
| 37, 38 | line in several parts | as a region, without the brush |
| 40, 41 | character as a symbol | u8 shape, u8 size, i16 style, colour (3 bytes), 3 bytes, i16 angle, x, y, u8 font |
| 43, 44 | picture as a symbol | u8, u8 style, x, y, u8 symbol, u8 font |
| 46 to 50 | region and line of version 450 | as before |
| 52, 53 | group of points | |
| 55, 56 | collection | |
| 61 to 71 | the last four kinds, version 800 | |

A polyline or region has the position of its coordinates in the file (i32) and their size in bytes (i32, with the highest bit for a smoothed line). Then come the number of parts (i16; i32 and 33 more bytes in version 800; not in kinds 7 and 8), the label point, in the short form an origin (two i32) from which its coordinates count, and the box.

A coordinate block starts with kind, bytes used after the first 8 (i16 each) and the next coordinate block (i32). The data go on in the next block when one is full. A line of one part is just a list of points. A region or a line with several parts first has a head for each part: number of points (i16, i32 from version 450), number of holes (i16, i32 from version 800), box, and i32 start of the points. That start is counted as if all coordinates took four bytes, also in the short form. Texts are stored here too, without a byte at the end.

The definitions of pens and so on lie in blocks with the same start of 8 bytes. Shapes name them by their number, counting from 1, with 0 for none.

| First byte | Definition, after an i32 with the number of uses |
|---|---|
| 1 | pen: u8 width in pixels, u8 pattern, u8 width in tenths of a point, colour. A width in pixels over 7 adds (value - 8) x 256 to the width in points |
| 2 | brush: u8 pattern, u8 transparent, colour, background colour |
| 3 | font: 32 characters |
| 4 | symbol: i16 number, i16 size, u8 not known, colour |

An index block has the number of entries at offset 2 (i16) and from offset 4 entries of 20 bytes: a box (4 x i32) and the block that it covers.

## Open questions and notes

- All of this is from one reader. Its authors mark several bytes as not known, among them 33 bytes in the shapes of version 800.
- GDAL says that MapInfo from 15.2 writes blocks of 16,384 bytes, and that any version should open blocks from 512 to 32,256 bytes.
- The files `.ind` (indexes of fields) are not described here.

## Sources

- [mitab_mapheaderblock.cpp](https://github.com/OSGeo/gdal/blob/d9e7fa1d62b59ead99e2ed80ad85f69f34937e52/ogr/ogrsf_frmts/mitab/mitab_mapheaderblock.cpp)
- [mitab_mapobjectblock.cpp](https://github.com/OSGeo/gdal/blob/d9e7fa1d62b59ead99e2ed80ad85f69f34937e52/ogr/ogrsf_frmts/mitab/mitab_mapobjectblock.cpp)
- [mitab_mapcoordblock.cpp](https://github.com/OSGeo/gdal/blob/d9e7fa1d62b59ead99e2ed80ad85f69f34937e52/ogr/ogrsf_frmts/mitab/mitab_mapcoordblock.cpp)
- [mitab_tooldef.cpp](https://github.com/OSGeo/gdal/blob/d9e7fa1d62b59ead99e2ed80ad85f69f34937e52/ogr/ogrsf_frmts/mitab/mitab_tooldef.cpp)
- [mitab_datfile.cpp](https://github.com/OSGeo/gdal/blob/d9e7fa1d62b59ead99e2ed80ad85f69f34937e52/ogr/ogrsf_frmts/mitab/mitab_datfile.cpp)
- [GDAL's page on the driver](https://gdal.org/en/stable/drivers/vector/mitab.html)
