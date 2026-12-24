---
id: gml-geography-markup-language
name: "Geography Markup Language"
also_known_as: ["GML", "ISO 19136"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["gml", "xml"]
mime_types: ["application/gml+xml"]
platforms: []
developers: ["Open Geospatial Consortium"]
first_released: "2000"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: ["x-fmt/227"]
  wikidata: ["Q926165"]
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples"]
---

# Geography Markup Language

An XML language for maps and other data about places. GML itself defines shapes, coordinate systems and the general form of a feature. Each user group adds a schema with its own kinds of features, so two GML files can look very different.

## How to recognise it

XML text that uses a namespace starting with `http://www.opengis.net/gml`. The root element is often a `FeatureCollection`, but an application schema can use any name.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| 1.0 | 2000 | Library of Congress |
| 2.0 | 2001. Simple flat shapes only | Library of Congress |
| 3.0 | end of 2002. Curves, bodies, networks and coverages | Library of Congress |
| 3.2.1 | 2007, also ISO 19136 | Library of Congress |
| 3.3 | adds to 3.2 without replacing it | OGC |
| application schemas | for example [ALKIS NAS (German cadastral exchange)](../a/alkis-nas.md), [BAG 2.0 extract (Dutch addresses and buildings)](../l/lv-bag-extract.md) and [GMLJP2](../g/gmljp2.md) | those pages |

## What opens it

| Program | What it does |
|---|---|
| GDAL (driver GML) | reads files with simple features in GML 2 or 3; writes 2.1.2, 3.1.1 and 3.2.1. Finds the fields by itself or takes them from a schema beside the file |
| GDAL (driver GMLAS) | reads files with complicated features by following their application schema |
| FME | reads and writes it (closed program) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GML 2.1.2](https://docs.ogc.org/is/02-069/02-069.pdf): the specification of the second version with all its elements
- [OGC, GML](https://www.ogc.org/standards/gml/): list of all versions
- [Shapes of version 2.1.2](https://schemas.opengis.net/gml/2.1.2/geometry.xsd): the schema
- [Points, lines and curves of version 3.2.1](https://schemas.opengis.net/gml/3.2.1/geometryPrimitives.xsd) and [their basic types](https://schemas.opengis.net/gml/3.2.1/geometryBasic0d1d.xsd): the schemas
- [Library of Congress, GML](https://www.loc.gov/preservation/digital/formats/fdd/fdd000296.shtml): history
- [GDAL GML page](https://gdal.org/en/stable/drivers/vector/gml.html) and [GMLAS page](https://gdal.org/en/stable/drivers/vector/gmlas.html): what the readers support
- [GDAL gml2ogrgeometry.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/ogr/gml2ogrgeometry.cpp): how each shape is read

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [GeoRSS](../g/georss.md): uses GML shapes in news feeds
- [GMLJP2](../g/gmljp2.md): GML inside a JPEG 2000 picture
- [Aeronautical Information Exchange Model](../a/aixm.md), aviation data, based on GML from version 5.0 on.

## Technical specification

The file is XML. A collection holds members (`featureMember` or `featureMembers`), each member is a feature, and a feature's properties are child elements. One or more of them hold a shape. `gml:id` (`fid` in version 2) names an object, and `xlink:href` can point to one that stands elsewhere, so a shape can be shared.

`srsName` on a shape names the coordinate system. It decides the order of the numbers as well: many systems that are named in the long form (`urn:ogc:def:crs:EPSG::4326`) have latitude first. GDAL swaps the numbers in that case.

**Coordinates.** Version 2 has `<coord>` with `<X>`, `<Y>` and `<Z>`, and `<coordinates>`, a text where commas split the numbers and spaces split the points. The attributes `decimal`, `cs` and `ts` can change these characters. Version 3 has `<pos>` for one point and `<posList>` for many, all numbers split by spaces. `srsDimension` says how many numbers make a point.

**Flat shapes.** `Point`, `LineString`, `LinearRing`, `Polygon` and collections of them. A polygon has `outerBoundaryIs` and `innerBoundaryIs` in version 2, `exterior` and `interior` in version 3. A ring ends with its first point again. The surrounding box is `Box` in version 2 and `Envelope` with `lowerCorner` and `upperCorner` in version 3.

**Curves in version 3.** A `Curve` has `segments`, a row of these:

| Segment | Meaning |
|---|---|
| `LineStringSegment` | straight pieces |
| `Arc` | circular arc through three points |
| `ArcString` | several arcs; each begins at the end of the last one, so n arcs have 2n + 1 points |
| `Circle` | full circle through three points |
| `ArcByBulge` | arc given by its two ends and how far it bends out |
| `ArcByCenterPoint`, `CircleByCenterPoint` | centre and radius; the arc also has a start and an end angle |
| `CubicSpline`, `BSpline`, `Bezier` | splines |
| `Clothoid` | spiral with evenly growing curvature |
| `Geodesic` | shortest line on the ellipsoid |

A `CompositeCurve` joins curves, and `OrientableCurve` with the orientation `-` uses one backwards. A `Surface` is made of patches: `PolygonPatch`, `Triangle` or `Rectangle`. A `Solid` is given by its outer surface. There are also elements for networks of nodes, edges and faces.

## Open questions and notes

- A file may be packed with gzip. GDAL opens a `.gz` directly for this format; a remark in its code names Ordnance Survey's MasterMap as the reason.
- `srsName` is often missing on the inner shapes; it then counts from the shape or box around them.

## Sources

- [GML 2.1.2](https://docs.ogc.org/is/02-069/02-069.pdf)
- [OGC, GML](https://www.ogc.org/standards/gml/)
- [Shapes of version 2.1.2](https://schemas.opengis.net/gml/2.1.2/geometry.xsd)
- [Points, lines and curves of version 3.2.1](https://schemas.opengis.net/gml/3.2.1/geometryPrimitives.xsd)
- [their basic types](https://schemas.opengis.net/gml/3.2.1/geometryBasic0d1d.xsd)
- [Library of Congress, GML](https://www.loc.gov/preservation/digital/formats/fdd/fdd000296.shtml)
- [GDAL GML page](https://gdal.org/en/stable/drivers/vector/gml.html)
- [GMLAS page](https://gdal.org/en/stable/drivers/vector/gmlas.html)
- [GDAL gml2ogrgeometry.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/ogr/gml2ogrgeometry.cpp)
