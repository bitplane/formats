---
id: geojson
name: "GeoJSON"
also_known_as: []
kinds: ["vector", "scientific or geospatial"]
extensions: ["geojson", "json"]
mime_types: ["application/geo+json"]
platforms: []
developers: ["GeoJSON working group", "Internet Engineering Task Force"]
first_released: "2008"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples"]
---

# GeoJSON

Points, lines and areas with their properties, written as JSON. It is a common format for maps on web pages.

## How to recognise it

JSON text with an object at the top whose `type` is `FeatureCollection`, `Feature` or the name of a shape, such as `Polygon`.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| 2008 | first version, dated 16 June 2008. A `crs` member can name another coordinate system | geojson.org |
| RFC 7946 | 2016. The `crs` member was removed: all positions are WGS 84. The direction of rings and the cutting of shapes at the 180° line were fixed | RFC 7946 |
| [GeoJSON text sequence](../g/geojson-text-sequence.md) | one object after the other, without a list around them | RFC 8142 |
| [OGC Features and Geometries JSON](../j/json-fg.md) | more shapes, other coordinate systems and time | OGC 21-045r1 |

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads and writes it |
| FME | reads and writes it (closed program) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [RFC 7946](https://www.rfc-editor.org/rfc/rfc7946.txt): the specification in use
- [GeoJSON 2008](https://geojson.org/geojson-spec.html): the first version
- [GDAL GeoJSON page](https://gdal.org/en/stable/drivers/vector/geojson.html): the options of one reader and writer

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [TopoJSON](../t/topojson.md): stores shared borders only once

## Technical specification

The text is JSON in UTF-8.

A `FeatureCollection` has a list `features`. Each `Feature` has a `geometry` (or null), a `properties` object (or null) and may have an `id`. A shape has a `type` and `coordinates`:

| Type | Coordinates |
|---|---|
| `Point` | one position |
| `MultiPoint` | a list of positions |
| `LineString` | a list of two or more positions |
| `MultiLineString` | a list of lines |
| `Polygon` | a list of rings: the first is the outer border, the others are holes |
| `MultiPolygon` | a list of polygons |
| `GeometryCollection` | has `geometries`, a list of shapes, in place of `coordinates` |

A position is a list of numbers: longitude, latitude and, if wanted, height in metres above the WGS 84 ellipsoid. A ring has at least four positions and the last is the same as the first. The outer ring runs against the clock and holes run with it. The 2008 version said nothing about the direction, so readers shouldn't refuse a file for it.

`bbox` can be added to any object. For flat data it is [west, south, east, north]. In a box that crosses the 180° line west is greater than east.

There is nothing in the format about colours or line widths.

## Open questions and notes

- The order is longitude first. GeoRSS and GPX name or write latitude first.

## Sources

- [RFC 7946](https://www.rfc-editor.org/rfc/rfc7946.txt)
- [GeoJSON 2008](https://geojson.org/geojson-spec.html)
- [GDAL GeoJSON page](https://gdal.org/en/stable/drivers/vector/geojson.html)
