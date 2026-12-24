---
id: mapml
name: "Map Markup Language"
also_known_as: ["MapML"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["mapml"]
mime_types: ["text/mapml"]
platforms: ["World Wide Web"]
developers: ["Maps for HTML Community Group (W3C)"]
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

# Map Markup Language

A proposal for maps as a part of HTML. A `.mapml` file is one layer of such a map: links to picture tiles, or points, lines and areas with their properties.

## How to recognise it

XML text whose root element is `<mapml->`, in the namespace of XHTML (`http://www.w3.org/1999/xhtml`). GDAL looks for the text `<mapml-`. Older files may have the root `<mapml>`, as in the text of the specification.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads and writes the shapes and their properties, not the tiles. Its page calls the support experimental |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [MapML specification](https://maps4html.org/MapML-Specification/spec/): the group's draft
- [GDAL MapML page](https://gdal.org/en/stable/drivers/vector/mapml.html): the part that GDAL supports
- [GDAL ogrmapmldataset.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/ogr/ogrsf_frmts/mapml/ogrmapmldataset.cpp): the reader and writer

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Geography Markup Language](../g/gml-geography-markup-language.md): another XML language for maps

## Technical specification

The document has a `<map-head>` (title, links, `<map-meta>` with settings such as the projection) and a `<map-body>`.

**Tiles.** `<map-extent units="…">` in the body names one of the known grids. In it, `<map-input>` elements describe values such as the zoom level, the row and the column, and `<map-link rel="tile" tref="…">` gives an address with places for these values. The reader fills them in for the part of the map that is shown. Tiles can also be listed one by one with `<map-tile>`.

| Grid | Projection |
|---|---|
| `OSMTILE` | EPSG:3857, the one used by most web maps |
| `WGS84` | EPSG:4326 |
| `CBMTILE` | EPSG:3978, for Canada |
| `APSTILE` | EPSG:5936, for the Arctic |

**Shapes.** Each `<map-feature>` can have a `<map-featurecaption>`, a `<map-geometry>` and `<map-properties>`, which holds the values as a piece of HTML, for example a table. `class` puts the feature into a named layer. The `cs` attribute of `<map-geometry>` names the coordinate system of the numbers.

`<map-geometry>` has one child:

| Element | Content |
|---|---|
| `<map-point>` | one `<map-coordinates>` with one position |
| `<map-linestring>` | one `<map-coordinates>` with two or more positions |
| `<map-polygon>` | a `<map-coordinates>` for each ring; the outer ring comes first and the last position of a ring repeats the first |
| `<map-multipoint>` | one `<map-coordinates>` with many positions |
| `<map-multilinestring>` | one `<map-coordinates>` for each line |
| `<map-multipolygon>` | several `<map-polygon>` |
| `<map-geometrycollection>` | several of the others |

`<map-coordinates>` holds numbers split by white space, always x (or longitude) first and then y (or latitude).

## Open questions and notes

- The specification writes the elements without `map-`. The names with `map-` are the ones used in files and by GDAL.

## Sources

- Date: no source
- [MapML specification](https://maps4html.org/MapML-Specification/spec/)
- [GDAL MapML page](https://gdal.org/en/stable/drivers/vector/mapml.html)
- [GDAL ogrmapmldataset.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/ogr/ogrsf_frmts/mapml/ogrmapmldataset.cpp)
