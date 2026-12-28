---
id: georss
name: "GeoRSS"
also_known_as: ["GeoRSS Simple", "GeoRSS GML"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["xml"]
mime_types: []
platforms: []
developers: ["GeoRSS community", "Open Geospatial Consortium"]
first_released: "<=2005"
date_basis: "sourced limit: the date of the oldest description"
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

# GeoRSS

A way to add a place to each entry of a news feed. A program that reads the feed can then draw the entries on a map as points, lines, boxes and areas.

## How to recognise it

An RSS or Atom feed (`<rss` or `<feed` near the start) that has elements from the namespace `http://www.georss.org/georss`.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| GeoRSS Simple | one element for each shape, with latitude and longitude as text | OGC 17-002r1 |
| GeoRSS GML | GML shapes inside `<georss:where>`; other coordinate systems are possible | OGC 17-002r1 |
| W3C Geo | an older way to give a point, now out of use | GDAL |

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads and writes RSS 2.0 and Atom 1.0 with all three ways to give a place |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OGC 17-002r1, GeoRSS Encoding Standard](https://docs.ogc.org/cs/17-002r1/17-002r1.html): the full rules with examples. It is a copy of the text of georss.org, made in January 2017
- [GDAL GeoRSS page](https://gdal.org/en/stable/drivers/vector/georss.html): what one reader does with each form
- [GDAL ogrgeorssdriver.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/ogr/ogrsf_frmts/georss/ogrgeorssdriver.cpp): how the file is recognised

## Samples

None recorded yet.

## Original software

There is no original program: the format was written as a standard for feeds.

## Related formats

- [Geography Markup Language](../g/gml-geography-markup-language.md): the source of the shapes in the GML form
- [GeoJSON](../g/geojson.md): a format for the same kind of shapes, not tied to a feed

## Technical specification

The elements stand inside `<item>` (RSS) or `<entry>` (Atom). Positions are latitude first, then longitude, in decimal degrees on WGS 84. Numbers are split by a space.

| Element | Content |
|---|---|
| `<georss:point>` | one position |
| `<georss:line>` | two or more positions |
| `<georss:polygon>` | four or more positions; the last is the same as the first |
| `<georss:box>` | two positions: the lower left corner and the upper right corner |

These can be added to a shape: `featuretypetag`, `relationshiptag`, `featurename`, `elev` (height in metres), `floor` (floor of a building) and `radius` (size in metres of a circle around the shape).

In the GML form `<georss:where>` holds one GML shape: `Point` with `pos`, `LineString` with `posList`, `Polygon` with an outer ring, or `Envelope` with `lowerCorner` and `upperCorner`. The order is latitude, longitude here too, unless another coordinate system is named.

## Open questions and notes

- The oldest date found is in an example of the standard, a feed from December 2005. When the format was first published isn't given there.
- The pages of www.georss.org that held the first text are gone.

## Sources

- [OGC 17-002r1, GeoRSS Encoding Standard](https://docs.ogc.org/cs/17-002r1/17-002r1.html)
- [GDAL GeoRSS page](https://gdal.org/en/stable/drivers/vector/georss.html)
- [GDAL ogrgeorssdriver.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/ogr/ogrsf_frmts/georss/ogrgeorssdriver.cpp)
