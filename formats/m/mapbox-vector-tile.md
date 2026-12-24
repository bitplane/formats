---
id: mapbox-vector-tile
name: "Mapbox Vector Tile"
also_known_as: ["MVT"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["mvt", "pbf"]
mime_types: ["application/vnd.mapbox-vector-tile"]
platforms: []
developers: ["Mapbox"]
first_released: "<=2016"
date_basis: "sourced limit: change log of the specification"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples"]
---

# Mapbox Vector Tile

One square tile of a map, with points, lines and areas and their attributes. Map programs load many tiles and draw them in a style of their own. The data is a message of Google's Protocol Buffers.

## How to recognise it

No signature. An uncompressed tile starts with the byte `1A`, the key of its first layer, if it has any. Tiles are often packed with gzip and then start with `1F 8B`; GDAL's reader unpacks them.

## Versions and variants

| Version | Date | What changed |
|---|---|---|
| 1 | not found | first version. Its layers may lack the version field |
| 2.0 | not found | Orientation of rings fixed, version field required, two layers with the same name forbidden |
| 2.1 | 19 January 2016 | Corrected wording, above all of `extent`. A `LineTo` that doesn't move is an error. Layers still say version 2 |

## What opens it

| Program | What it does |
|---|---|
| [GDAL](https://gdal.org/en/stable/drivers/vector/mvt.html) | reads and writes tiles, and folders and MBTiles files full of them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Vector Tile Specification 2.1](https://github.com/mapbox/vector-tile-spec/blob/21ff2cbd83c241d0ecdce0c782ecc08a565e713b/2.1/README.md), by Mapbox
- [vector_tile.proto](https://github.com/mapbox/vector-tile-spec/blob/21ff2cbd83c241d0ecdce0c782ecc08a565e713b/2.1/vector_tile.proto), the scheme with the field numbers
- [Change log](https://github.com/mapbox/vector-tile-spec/blob/21ff2cbd83c241d0ecdce0c782ecc08a565e713b/CHANGELOG.md)
- [ogrmvtdataset.cpp](https://github.com/OSGeo/gdal/blob/d9e7fa1d62b59ead99e2ed80ad85f69f34937e52/ogr/ogrsf_frmts/mvt/ogrmvtdataset.cpp), GDAL's reader and writer

## Samples

None recorded yet.

## Original software

Map software and tile servers.

## Related formats

- [MBTiles](../m/mbtiles.md), a database that often holds such tiles
- [GeoJSON](../g/geojson.md), the same kind of data as text

## Technical specification

In Protocol Buffers each field starts with a key, `field number * 8 + type`, as a number of variable length: seven bits per byte, lowest first, with the top bit set if another byte follows. Type 0 is such a number, type 1 has eight bytes, type 2 has a length and that many bytes, type 5 has four bytes.

The tile holds only layers, field 3.

| Field of a layer | Contents |
|---|---|
| 15 | version, 1 or 2 |
| 1 | name |
| 2 | one feature, repeated |
| 3 | one key as text, repeated |
| 4 | one value, repeated |
| 5 | extent: units along each side of the tile. 4096 if missing |

A value has exactly one field: 1 text, 2 float, 3 double, 4 whole number, 5 unsigned number, 6 signed number in zigzag form, 7 true or false.

| Field of a feature | Contents |
|---|---|
| 1 | id |
| 2 | attributes: pairs of an index into the layer's keys and one into its values, from 0 |
| 3 | kind: 0 unknown, 1 point, 2 line, 3 polygon |
| 4 | geometry, a list of unsigned numbers |

The geometry is a row of commands. A command number holds the command in its lowest three bits and a repeat count above them.

| Command | Number | Follows |
|---|---|---|
| MoveTo | 1 | x and y per repeat |
| LineTo | 2 | x and y per repeat |
| ClosePath | 7 | nothing. The count is 1 |

Coordinates are in zigzag form: `n` stands for `(n >> 1) ^ -(n & 1)`, so that 0, 1, 2, 3 mean 0, -1, 1, -2. Each is counted from the last point, the first from (0,0). ClosePath doesn't move that point. The origin is the top left corner of the tile, x runs to the right and y down. Points may lie outside of the tile.

Several points are one MoveTo with a count above 1. Each further line starts with a new MoveTo. A polygon ring is MoveTo, LineTo and ClosePath, without repeating the first point. An outer ring runs clockwise on the screen, a hole the other way, and holes follow their outer ring.

Example from the specification: `9 4 4 18 0 16 16 0` is a line from (2,2) to (2,10) to (10,10).

The tile doesn't say where it lies. That comes from its address, usually zoom level, column and row in Web Mercator.

## Open questions and notes

- The text of the specification and GDAL's reader agree on commands, numbers and direction of y.

## Sources

- [Vector Tile Specification 2.1](https://github.com/mapbox/vector-tile-spec/blob/21ff2cbd83c241d0ecdce0c782ecc08a565e713b/2.1/README.md)
- [vector_tile.proto](https://github.com/mapbox/vector-tile-spec/blob/21ff2cbd83c241d0ecdce0c782ecc08a565e713b/2.1/vector_tile.proto)
- [Change log](https://github.com/mapbox/vector-tile-spec/blob/21ff2cbd83c241d0ecdce0c782ecc08a565e713b/CHANGELOG.md)
- [ogrmvtdataset.cpp](https://github.com/OSGeo/gdal/blob/d9e7fa1d62b59ead99e2ed80ad85f69f34937e52/ogr/ogrsf_frmts/mvt/ogrmvtdataset.cpp)
