---
id: openstreetmap-pbf
name: "OpenStreetMap PBF"
also_known_as: ["OSM PBF", "Protocolbuffer Binary Format"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["osm.pbf", "pbf"]
mime_types: []
platforms: []
developers: ["OpenStreetMap contributors"]
first_released: "<=2010"
date_basis: "sourced limit: change log of the reference code"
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

# OpenStreetMap PBF

Map data of OpenStreetMap in a compact form: points, ways, relations and their tags. It says what is there, not how it is drawn. The older form of the same data is XML.

## How to recognise it

After a length of four bytes come the byte `0A`, a `09` and the text `OSMHeader`.

## Versions and variants

None known apart from the features named in the file. A program must reject a file with a required feature that it doesn't know.

| Feature | Meaning |
|---|---|
| `OsmSchema-V0.6` | data of OpenStreetMap's model 0.6 |
| `DenseNodes` | points in columns |
| `HistoricalInformation` | old and deleted versions too |
| `LocationsOnWays` | optional: ways also hold coordinates |
| `Sort.Type_then_ID` | optional: sorted by kind and number |

## What opens it

| Program | What it does |
|---|---|
| [GDAL](https://gdal.org/en/stable/drivers/vector/osm.html) | reads the files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PBF Format](https://wiki.openstreetmap.org/wiki/PBF_Format), OpenStreetMap wiki
- [fileformat.proto](https://github.com/openstreetmap/OSM-binary/blob/9f01ad3ece9737503a059d58749e02c9008d5699/osmpbf/fileformat.proto) and [osmformat.proto](https://github.com/openstreetmap/OSM-binary/blob/9f01ad3ece9737503a059d58749e02c9008d5699/osmpbf/osmformat.proto), the schemes of the reference code
- [osm_parser.cpp](https://github.com/OSGeo/gdal/blob/d9e7fa1d62b59ead99e2ed80ad85f69f34937e52/ogr/ogrsf_frmts/osm/osm_parser.cpp), GDAL's reader

## Samples

None recorded yet.

## Original software

Osmosis has the reference code.

## Related formats

- [Mapbox Vector Tile](../m/mapbox-vector-tile.md), map tiles for drawing, which can also end in `.pbf`
- [OsmAnd map](../o/osmand-obf.md) and [MAPS.ME map](../m/maps-me-mwm.md): maps for telephones, made from this data

## Technical specification

The file is a row of blocks:

| Size | Contents |
|---|---|
| 4 | length of the block head, highest byte first. Less than 64 KiB |
| that many | block head |
| as the head says | block body |

Head and body are messages of Protocol Buffers: a key `field number * 8 + type`, then the value. Numbers have seven bits per byte, lowest first. Signed ones are in zigzag form, so that 0, 1, 2, 3 mean 0, -1, 1, -2.

| Message | Fields |
|---|---|
| Head | 1 kind of block, 2 index data (free), 3 size of the body |
| Body | 2 size when unpacked, then one of: 1 plain data, 3 zlib, 4 LZMA, 5 bzip2 (dropped in 2010), 6 LZ4, 7 Zstandard |

Every program must know plain data and zlib. Unpacked data must stay below 32 MiB. Kinds are `OSMHeader`, which comes first, and `OSMData`; others are skipped.

| Field of the header block | Contents |
|---|---|
| 1 | frame: 1 left, 2 right, 3 top, 4 bottom, in billionths of a degree |
| 4, 5 | required and optional features |
| 16, 17 | program and source |
| 32, 33, 34 | time, number and address for updates |

| Field of a data block | Contents |
|---|---|
| 1 | table of texts. Number 0 is empty |
| 2 | one group, repeated |
| 17 | step of the coordinates, 100 billionths of a degree if missing |
| 18 | step of the times, 1000 milliseconds if missing |
| 19, 20 | shift of latitude and longitude in billionths of a degree |

`degrees = (shift + step * number) / 1000000000`

A group holds one kind of thing only: 1 points one by one, 2 points in columns, 3 ways, 4 relations, 5 change sets.

| Thing | Fields |
|---|---|
| Point | 1 id, 2 keys, 3 values, 4 history, 8 latitude, 9 longitude |
| Points in columns | 1 ids, 5 history, 8 latitudes, 9 longitudes, 10 keys and values |
| Way | 1 id, 2 keys, 3 values, 4 history, 8 ids of its points, 9 and 10 latitudes and longitudes (optional) |
| Relation | 1 id, 2 keys, 3 values, 4 history, 8 roles, 9 ids of the members, 10 their kinds: 0 point, 1 way, 2 relation |

Keys, values and roles are numbers in the table of texts. Columns, the points of a way and the members of a relation hold differences from the entry before. In field 10 of the columns, each point has its keys and values in turn and then a 0; the field is empty if no point in the block has any.

## Open questions and notes

- GDAL takes blocks up to 64 MiB, twice the limit of the description.

## Sources

- Date: [history of the reference code](https://github.com/openstreetmap/OSM-binary/commits/9f01ad3ece9737503a059d58749e02c9008d5699), with a change of December 2010
- [PBF Format](https://wiki.openstreetmap.org/wiki/PBF_Format)
- [fileformat.proto](https://github.com/openstreetmap/OSM-binary/blob/9f01ad3ece9737503a059d58749e02c9008d5699/osmpbf/fileformat.proto)
- [osmformat.proto](https://github.com/openstreetmap/OSM-binary/blob/9f01ad3ece9737503a059d58749e02c9008d5699/osmpbf/osmformat.proto)
- [osm_parser.cpp](https://github.com/OSGeo/gdal/blob/d9e7fa1d62b59ead99e2ed80ad85f69f34937e52/ogr/ogrsf_frmts/osm/osm_parser.cpp)
