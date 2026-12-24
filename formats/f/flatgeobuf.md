---
id: flatgeobuf
name: "FlatGeobuf"
also_known_as: ["FGB"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["fgb"]
mime_types: []
platforms: []
developers: ["Björn Harrtell"]
first_released: "2019"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: []
---

# FlatGeobuf

Map data: points, lines and areas, each with a set of facts such as a name or a number. It is meant for reading quickly, also over the web, where a program can fetch only the part of the map it shows.

## How to recognise it

The file starts with `66 67 62 03 66 67 62`, which is `fgb`, the version and `fgb` again. The eighth byte is the patch number: the project's code writes 0, its README shows 1.

## Versions and variants

| Version | Date | What changed |
|---|---|---|
| 1.0.0 | 25 August 2019 | first version; not widely used |
| 2.0.0 | 24 November 2019 | mixed kinds of shapes in one file, curves, facts that differ from shape to shape; not widely used |
| 3.0.0 | 28 January 2020 | faster index |
| 3.0.1 | 28 January 2020 | parts start at multiples of 8 bytes |

A draft in the project describes a second file, `.fgx`, with extra indexes. It starts with `66 67 78 01 66 67 78 00`.

## What opens it

| Program | What it does |
|---|---|
| [GDAL](https://gdal.org/en/stable/drivers/vector/flatgeobuf.html) 3.1 and later | reads and writes |
| QGIS 3.16 and later, GeoServer, PostGIS 3.2 and later | read or write, according to the project's list |
| [The project's own libraries](https://github.com/flatgeobuf/flatgeobuf) | read and write, in several programming languages |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FlatGeobuf: README](https://github.com/flatgeobuf/flatgeobuf/blob/6220f2d105c439f6fa88fb62f22b7e6f0ca8cf4d/README.md): the order of the parts and the reasons for the design
- [FlatGeobuf: `header.fbs`](https://github.com/flatgeobuf/flatgeobuf/blob/6220f2d105c439f6fa88fb62f22b7e6f0ca8cf4d/src/fbs/header.fbs) and [`feature.fbs`](https://github.com/flatgeobuf/flatgeobuf/blob/6220f2d105c439f6fa88fb62f22b7e6f0ca8cf4d/src/fbs/feature.fbs): every field of the header and of a shape
- [FlatGeobuf: format changelog](https://github.com/flatgeobuf/flatgeobuf/blob/6220f2d105c439f6fa88fb62f22b7e6f0ca8cf4d/doc/format-changelog.md): the versions
- [GDAL: FlatGeobuf](https://gdal.org/en/stable/drivers/vector/flatgeobuf.html): what GDAL supports

## Samples

- [FlatGeobuf: `test/data`](https://github.com/flatgeobuf/flatgeobuf/tree/6220f2d105c439f6fa88fb62f22b7e6f0ca8cf4d/test/data): the project's test files

## Original software

- [FlatGeobuf](https://github.com/flatgeobuf/flatgeobuf) (open source)

## Related formats

- [Shapefile](../s/shapefile.md): the older format for the same work

## Technical specification

All numbers are little-endian. Text is UTF-8. Header and shapes are stored with FlatBuffers, a general way to pack fields into bytes. The two `.fbs` files under Documentation are needed to take them apart.

| Part | Holds |
|---|---|
| Start | 8 bytes: `fgb`, version, `fgb`, patch number |
| Header | its size (4 bytes), then a FlatBuffers table |
| Index | a tree of rectangles; may be missing |
| Shapes | for each, its size (4 bytes), then a FlatBuffers table |

### Header

It holds the name, the rectangle around all shapes, the kind of shape, whether there are z, m and time values, the columns, the number of shapes (0 if not known), the node size of the index, the coordinate system, a title, a description and other notes. A node size of 0 means there is no index. Without a value it is 16.

The kinds of shape use the numbers of the WKB standard. 0 is unknown, 1 point, 2 line, 3 polygon, 4 to 6 several of these, 7 a mixed collection, and the numbers up to 17 stand for curves and surfaces.

### Index

The index is a packed Hilbert R-tree. The shapes are first sorted along a Hilbert curve, so that neighbours on the map are near each other in the file. Each node has 40 bytes: smallest x, smallest y, largest x and largest y as doubles, and an 8-byte offset. The top node comes first and the lowest level last.

The lowest level has one node for each shape. Each level above has one node for every group of nodes below, as many as the node size; the last group may be smaller. This goes on until a level has one node, and there is always at least one level above the lowest. The index takes 40 bytes times the number of all nodes.

In the lowest level the offset counts bytes from the start of the shapes part. In the levels above it is the number of the node's first child, counted from the top node as 0.

### Shapes

A shape has a list of coordinates, x and y in turn, as doubles. Values for z, m and time (`t` and `tm`) stand in lists of their own. `ends` says where each ring or line ends in the list, counted in points from the start of the shape; it may be missing if there is only one. Shapes made of other shapes hold them as parts.

The facts are one run of bytes: a column number (2 bytes), then the value. The type of the column says how long the value is: 0 signed byte, 1 unsigned byte, 2 yes or no (1 byte), 3 and 4 signed and unsigned 2 bytes, 5 and 6 the same with 4 bytes, 7 and 8 with 8 bytes, 9 float, 10 double, 11 text, 12 JSON, 13 date and time as text, 14 other data. Text and other data of no fixed size start with a 4-byte length.

## Open questions and notes

- The README gives `01` as the last byte of the start, the code `00`. Readers are told to accept any patch number.

## Sources

- Date: [FlatGeobuf: format changelog](https://github.com/flatgeobuf/flatgeobuf/blob/6220f2d105c439f6fa88fb62f22b7e6f0ca8cf4d/doc/format-changelog.md)
- [FlatGeobuf: README](https://github.com/flatgeobuf/flatgeobuf/blob/6220f2d105c439f6fa88fb62f22b7e6f0ca8cf4d/README.md)
- [FlatGeobuf: `header.fbs`](https://github.com/flatgeobuf/flatgeobuf/blob/6220f2d105c439f6fa88fb62f22b7e6f0ca8cf4d/src/fbs/header.fbs), [`feature.fbs`](https://github.com/flatgeobuf/flatgeobuf/blob/6220f2d105c439f6fa88fb62f22b7e6f0ca8cf4d/src/fbs/feature.fbs)
- [FlatGeobuf: `packedrtree.h`](https://github.com/flatgeobuf/flatgeobuf/blob/6220f2d105c439f6fa88fb62f22b7e6f0ca8cf4d/src/cpp/packedrtree.h), [`geojson.h`](https://github.com/flatgeobuf/flatgeobuf/blob/6220f2d105c439f6fa88fb62f22b7e6f0ca8cf4d/src/cpp/geojson.h)
