---
id: well-known-text-and-binary
name: "Well-known text and binary"
also_known_as: ["WKT", "WKB", "EWKT", "EWKB", "OGC Well Known Text", "OGC Well Known Binary"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["wkt", "wkb"]
mime_types: []
platforms: []
developers: ["Open Geospatial Consortium"]
first_released: "<=2010"
date_basis: "sourced limit: the standard's edition 1.2.1"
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

# Well-known text and binary

Two ways to write one shape on a map, as text and as bytes. They are used mostly inside databases and other files, and sometimes alone in a file. The same standard defines a text form for coordinate systems, which isn't described here.

## How to recognise it

The text starts with the name of a shape, such as `POINT`, `LINESTRING` or `POLYGON`. The binary form starts with a byte 0 or 1 and a four-byte number for the kind of shape.

## Versions and variants

| Form | What is different |
|---|---|
| Standard | kinds from 1. 1000, 2000 or 3000 is added for Z, M or both |
| Old form with height | 80000000 hex is added to the kind for Z |
| EWKB, PostGIS | 20000000 hex is added to the kind, and the number of the coordinate system (SRID) follows it |
| IBM DB2 7.2 | the first byte also has the bits 30 hex set |

The last three are described after GDAL's code.

## What opens it

| Program | What it does |
|---|---|
| [GDAL](https://gdal.org/) | reads and writes both forms |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Simple feature access, part 1](https://docs.ogc.org/is/06-103r4/06-103r4.pdf), OGC 06-103r4, edition 1.2.1: chapter 7 has the text, chapter 8 the binary form
- [ogrgeometry.cpp](https://github.com/OSGeo/gdal/blob/d9e7fa1d62b59ead99e2ed80ad85f69f34937e52/ogr/ogrgeometry.cpp) and [ogr_core.h](https://github.com/OSGeo/gdal/blob/d9e7fa1d62b59ead99e2ed80ad85f69f34937e52/ogr/ogr_core.h), GDAL's reader and writer

## Samples

None recorded yet.

## Original software

Databases for maps.

## Related formats

- [GeoJSON](../g/geojson.md)
- [Geography Markup Language](../g/gml-geography-markup-language.md)
- [Shapefile](../s/shapefile.md)

## Technical specification

**Text.** The name of the shape, then `Z`, `M` or `ZM` if there are more than two values per point, then the points in brackets, or `EMPTY`. The values of a point are separated by spaces, points by commas.

```
Point (10 10)
LineString (10 10, 20 20, 30 40)
Polygon ((10 10, 10 20, 20 20, 20 15, 10 10))
MultiPoint ((10 10), (20 20))
MultiPolygon (((10 10, 10 20, 20 20, 20 15, 10 10)), ((60 60, 70 70, 80 60, 60 60)))
GeometryCollection (POINT (10 10), LINESTRING (15 15, 20 20))
Point ZM (10 10 5 40)
```

The first ring of a polygon is its outline, further ones are holes. The last point of a ring repeats the first.

**Binary.**

| Offset | Size | Contents |
|---|---|---|
| 0 | 1 | byte order: 0 highest byte first, 1 lowest byte first |
| 1 | 4 | kind of shape |
| 5 | | contents |

| Kind | Shape | Contents |
|---|---|---|
| 1 | Point | x and y |
| 2 | LineString | number of points, points |
| 3 | Polygon | number of rings. Each ring: number of points, points |
| 4 | MultiPoint | number of shapes, then whole shapes, each with its own byte order and kind |
| 5 | MultiLineString | the same |
| 6 | MultiPolygon | the same |
| 7 | GeometryCollection | the same, with shapes of any kind |
| 15 | PolyhedralSurface | the same, of polygons |
| 16 | TIN | the same |
| 17 | Triangle | like Polygon |

Kinds 8 to 14 are kept for curves and surfaces of other parts of the standard. Counts have four bytes, coordinates are doubles of eight bytes. With Z, M or both, each point has three or four doubles: x, y, z, m.

## Open questions and notes

- The unit and direction of the axes come from the coordinate system, which isn't part of the plain forms.
- The standard's own example calls one shape `Polyhedron`, while its grammar has only `polyhedralsurface`.

## Sources

- [Simple feature access, part 1](https://docs.ogc.org/is/06-103r4/06-103r4.pdf)
- [ogrgeometry.cpp](https://github.com/OSGeo/gdal/blob/d9e7fa1d62b59ead99e2ed80ad85f69f34937e52/ogr/ogrgeometry.cpp)
- [ogr_core.h](https://github.com/OSGeo/gdal/blob/d9e7fa1d62b59ead99e2ed80ad85f69f34937e52/ogr/ogr_core.h)
