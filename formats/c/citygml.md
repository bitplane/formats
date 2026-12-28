---
id: citygml
name: "CityGML"
also_known_as: ["City Geography Markup Language"]
kinds: ["3D model or scene", "scientific or geospatial"]
extensions: ["gml"]
mime_types: []
platforms: []
developers: ["Open Geospatial Consortium"]
first_released: "2008"
date_basis: "Version 1.0.0 became a standard in August 2008 ([Wikipedia](https://en.wikipedia.org/wiki/CityGML))"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# CityGML

CityGML describes whole cities as 3D models: ground, buildings with walls, roofs, doors and rooms, bridges, tunnels, roads, water, trees and street furniture. Unlike a plain mesh it says what each surface *is*. The same object can be present in up to five levels of detail, from a footprint to a building with rooms. Many towns publish their city models in it.

It is an XML format, built on GML, the general geography language of the same body.

## How to recognise it

- XML text whose root element is `CityModel`. The namespace tells the version: `http://www.opengis.net/citygml/2.0` for the core of version 2.0.
- The ending `.gml` belongs to all GML files, so the namespace has to be looked at.

## Versions and variants

| Version | Standard | Remarks |
|---|---|---|
| 1.0 | 08-007r1, 2008 | [listed by the OGC](https://www.ogc.org/standards/citygml/), not opened |
| 2.0 | 12-019, 2012 | adds bridges, tunnels and level 0 for buildings; described below |
| 3.0 | 20-010 (model) and 21-006r2 (XML form, 2023) | new model, in which XML is one form among others |

- CityJSON is a separate, shorter form of the same model in JSON.

## What opens it

| Program | What it does |
|---|---|
| libcitygml | open-source library in C++ that reads the files into polygons |
| azul, Aristoteles | free viewers named by Wikipedia |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OGC 12-019, CityGML 2.0](https://docs.ogc.org/is/12-019/12-019.pdf), the standard with all schemas and examples, free of charge
- [OGC 21-006r2, XML form of CityGML 3.0](https://docs.ogc.org/is/21-006r2/21-006r2.html); only its front matter was read for this page
- [OGC page of all versions](https://www.ogc.org/standards/citygml/)
- Source of libcitygml: [names of the elements](https://github.com/jklimke/libcitygml/blob/141ed719c0ccdf8691e1dc98aa4f915438292b6b/sources/src/parser/nodetypes.cpp), [rings](https://github.com/jklimke/libcitygml/blob/141ed719c0ccdf8691e1dc98aa4f915438292b6b/sources/src/parser/linearringelementparser.cpp), [repeated shapes](https://github.com/jklimke/libcitygml/blob/141ed719c0ccdf8691e1dc98aa4f915438292b6b/sources/src/parser/implicitgeometryelementparser.cpp)

## Samples

- The [OGC's page](https://www.ogc.org/standards/citygml/) links to a list of cities with open 3D models.
- [Berlin in 3D](https://archive.org/details/berlin-citygml): the city's open data, one ZIP file for each district (not opened)

## Original software

- [3D City Database Importer/Exporter](https://github.com/3dcitydb/importer-exporter/releases), open source, from the 3DCityDB project. It reads and writes CityGML for a database; the newest version seen is 5.5.3
- [eveBIM](https://archive.org/details/eve-bim-pc-mac), 4.2.4.585 for Windows and 3.6.1.428 for macOS, a viewer that names CityGML among its formats

None of them was opened for this page.

## Related formats

- [Geography Markup Language](../g/gml-geography-markup-language.md): the language below it
- [COLLADA](../c/collada.md) and [X3D](../x/x3d.md): materials follow X3D
- [Indexed 3D Scene Layer (I3S, SLPK)](../i/indexed-3d-scene-layer-i3s.md): Esri's form for showing city models on the web

## Technical specification

This describes version 2.0.

**Tree.** `CityModel` holds a bounding box and any number of `cityObjectMember` elements, each with one object. The kinds of objects are split into modules with their own namespaces, all of the form `http://www.opengis.net/citygml/NAME/2.0`:

| Module | Usual prefix | What it holds |
|---|---|---|
| (core) | `core` | city model, base classes, addresses, repeated shapes |
| `appearance` | `app` | textures and materials |
| `building` | `bldg` | buildings, their parts, surfaces, openings and rooms |
| `bridge`, `tunnel` | `brid`, `tun` | the same for bridges and tunnels |
| `relief` | `dem` | ground |
| `transportation` | `tran` | roads, railways, squares |
| `waterbody` | `wtr` | water |
| `vegetation` | `veg` | single trees and areas of plants |
| `landuse` | `luse` | use of the land |
| `cityfurniture` | `frn` | lamps, benches, signs |
| `cityobjectgroup` | `grp` | groups of objects |
| `generics` | `gen` | free objects and attributes |
| `texturedsurface` | `tex` | older way to give materials, no longer recommended |

The prefixes are a custom; only the namespace counts.

**Levels of detail.** The name of a geometry property carries its level, for example `lod2MultiSurface` or `lod1Solid`:

| Level | Meaning |
|---|---|
| 0 | ground with a picture on it; buildings as footprint or edge of the roof |
| 1 | buildings as blocks with flat tops |
| 2 | roof shapes and surfaces with a meaning (wall, roof, ground) |
| 3 | detailed outside with doors and windows |
| 4 | as 3, with rooms inside |

**Geometry.** Shapes are those of GML 3.1.1 made of flat pieces: `MultiSurface`, `CompositeSurface`, `Solid`, `TriangulatedSurface` and `Polygon`. A polygon has one `exterior` ring and any number of `interior` ones, which are holes. A ring lists its points in a `posList` (or in single `pos` elements), three numbers for each. The last point repeats the first. Seen from outside the outer ring runs counter-clockwise and holes run clockwise. Coordinates are those of the real world in the reference system named by the attribute `srsName`.

**Repeated shapes.** A lamp or a tree can be stored once and placed many times (`ImplicitGeometry`): a reference to a GML shape or to an outside file such as VRML with its MIME type, a reference point in world coordinates, and a matrix of 4 × 4 numbers written row by row, which is applied first.

**Appearance.** A material (`X3DMaterial`) names the surfaces it covers by their `gml:id`. A texture (`ParameterizedTexture`) names an image file and gives for each ring a list of coordinates (`textureCoordinates` with the attribute `ring`), one pair for each point. The image covers 0 to 1 in both directions, and its lower left corner is 0, 0.

## Open questions and notes

- libcitygml takes three numbers for each point and warns about files that announce another count.

## Sources

- [OGC 12-019, CityGML 2.0](https://docs.ogc.org/is/12-019/12-019.pdf)
- [OGC 21-006r2, XML form of CityGML 3.0](https://docs.ogc.org/is/21-006r2/21-006r2.html)
- [OGC page of all versions](https://www.ogc.org/standards/citygml/)
- [names of the elements](https://github.com/jklimke/libcitygml/blob/141ed719c0ccdf8691e1dc98aa4f915438292b6b/sources/src/parser/nodetypes.cpp)
- [rings](https://github.com/jklimke/libcitygml/blob/141ed719c0ccdf8691e1dc98aa4f915438292b6b/sources/src/parser/linearringelementparser.cpp)
- [repeated shapes](https://github.com/jklimke/libcitygml/blob/141ed719c0ccdf8691e1dc98aa4f915438292b6b/sources/src/parser/implicitgeometryelementparser.cpp)
