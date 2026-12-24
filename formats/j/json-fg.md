---
id: json-fg
name: "OGC Features and Geometries JSON"
also_known_as: ["JSON-FG"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["json"]
mime_types: ["application/geo+json"]
platforms: []
developers: ["Open Geospatial Consortium"]
first_released: "2026"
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

# OGC Features and Geometries JSON

[GeoJSON](../g/geojson.md) with additions for things it can't hold: other coordinate systems, solid bodies, arcs and dates. A program that only knows GeoJSON can still open the file and sees the parts it knows.

## How to recognise it

A GeoJSON file whose top object has a `conformsTo` list with addresses that start with `http://www.opengis.net/spec/json-fg-1/`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads and writes it; its page says that it follows a draft of the standard and knows bodies only with a single outer shell |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OGC 21-045r1, Part 1: Core](https://docs.ogc.org/is/21-045r1/21-045r1.html): the standard, approved in August 2025 and published on 30 April 2026
- [GDAL JSONFG page](https://gdal.org/en/stable/drivers/vector/jsonfg.html): which parts one reader supports

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [GeoJSON](../g/geojson.md): the format it is built on

## Technical specification

The additions to GeoJSON are new members with their own names:

| Member | Where | Content |
|---|---|---|
| `conformsTo` | top object only, required | list of addresses that name the version and the parts used |
| `featureType` | feature or collection | the kind of the feature |
| `coordRefSys` | collection, feature or shape | the coordinate system of the shapes in `place`. The nearest one counts. It is an address, an object with `href` and `epoch`, or a list that joins two systems |
| `place` | feature | a shape in another coordinate system or of a new type |
| `time` | feature | `date`, `timestamp` or `interval`. `..` marks an open end |

`geometry` keeps its meaning: a plain GeoJSON shape in WGS 84. `coordRefSys` doesn't apply to it. If the shape fits plain GeoJSON it is stored in `geometry` and `place` is null or left out. If it doesn't, it is stored in `place`, and `geometry` is null or holds a simpler shape for older readers.

The new types in `place` are:

- `Polyhedron` and `MultiPolyhedron`: a body given by shells. Each shell is a list of polygons, the first shell is the outside and the others are hollows. All positions have three numbers.
- `Prism` and `MultiPrism`: a flat shape that is pulled up from a lower to an upper limit. From a point this gives an upright line, from a line a wall and from a polygon a body.
- `CircularString`, `CompoundCurve`, `CurvePolygon`, `MultiCurve` and `MultiSurface`: shapes with circular arcs.

The order of the numbers in `place` is the order that the coordinate system defines. That can be latitude first. For drawings without a place on the earth there are two special systems, `Engineering2D` (x, y) and `Engineering3D` (x, y, z).

## Open questions and notes

None recorded yet.

## Sources

- [OGC 21-045r1, Part 1: Core](https://docs.ogc.org/is/21-045r1/21-045r1.html)
- [GDAL JSONFG page](https://gdal.org/en/stable/drivers/vector/jsonfg.html)
