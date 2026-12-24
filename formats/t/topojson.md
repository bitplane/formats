---
id: topojson
name: "TopoJSON"
also_known_as: []
kinds: ["vector", "scientific or geospatial"]
extensions: ["topojson", "json"]
mime_types: []
platforms: []
developers: ["Mike Bostock", "Calvin Metcalf"]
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
needs: ["date", "samples"]
---

# TopoJSON

Maps written as JSON in which each border is stored once. Two countries that touch use the same piece of line, so the file is smaller than [GeoJSON](../g/geojson.md) and the borders always fit each other.

## How to recognise it

JSON text with an object at the top whose `type` is `Topology` and that has the members `objects` and `arcs`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads it, doesn't write it |
| FME | has a reader (closed program) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The TopoJSON Format Specification](https://github.com/topojson/topojson-specification/blob/7939fe0834f36af8b935ec1827cb0abdd1e34d36/README.md): the makers' full description
- [GDAL TopoJSON page](https://gdal.org/en/stable/drivers/vector/topojson.html): what one reader does

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [GeoJSON](../g/geojson.md): the shapes have the same names

## Technical specification

The top object has:

| Member | Content |
|---|---|
| `type` | `Topology` |
| `arcs` | list of arcs; each is a list of two or more positions |
| `objects` | named shapes |
| `transform` | optional: `scale` and `translate`, two numbers each |
| `bbox` | optional; always in real coordinates, not scaled |

**Positions.** Without `transform` the numbers are plain coordinates. With it they are whole numbers. In an arc the first position is absolute and each later one is the difference from the one before. So a reader adds up x and y along the arc, starting from 0 for every new arc, and then calculates sum × scale + translate. Numbers after the first two in a position are not changed. The positions of `Point` and `MultiPoint` are scaled too, but they aren't differences.

**Shapes.** The types are those of GeoJSON. In a `LineString`, `MultiLineString`, `Polygon` or `MultiPolygon` the member `arcs` takes the place of `coordinates`, with numbers of arcs in place of positions. Arcs are counted from 0. A negative number means the arc is used backwards: −1 is arc 0 turned round, −2 is arc 1 turned round. When arcs are joined, the last point of one is the first point of the next, and only one of the two is kept.

A polygon is a list of rings: the first is the outer border, the others are holes. Shapes may have `id` and `properties`.

## Open questions and notes

- The specification names no file ending. GDAL knows files by `.topojson` or `.json`.

## Sources

- Date: no source
- [The TopoJSON Format Specification](https://github.com/topojson/topojson-specification/blob/7939fe0834f36af8b935ec1827cb0abdd1e34d36/README.md)
- [GDAL TopoJSON page](https://gdal.org/en/stable/drivers/vector/topojson.html)
