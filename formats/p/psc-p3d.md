---
id: psc-p3d
name: "P3D (Pittsburgh Supercomputing Center)"
also_known_as: ["Pittsburgh Supercomputing Center 3D Metafile"]
kinds: ["3D model or scene"]
extensions: ["p3d"]
mime_types: []
platforms: []
developers: ["Pittsburgh Supercomputing Center"]
first_released: ""
date_basis: ""
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software", "release date"]
---

# P3D (Pittsburgh Supercomputing Center)

P3D is a scene format of the Pittsburgh Supercomputing Center, meant as a common form between scientific programs and different renderers. A file is a program in a small subset of Common Lisp that builds up a scene.

## How to recognise it

Text in the notation of Lisp, with expressions such as `(setq red (make-color :r 1.0 :g 0.0 :b 0.0))` and the word `snap`. No signature is described.

## Versions and variants

None recorded.

## What opens it

No program that opens these files today was found.

## Documentation

- [Description in the Encyclopedia of Graphics File Formats](https://www.fileformat.info/format/p3d/egff.htm)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

Other formats with the ending `p3d` have nothing to do with this one, for example [NHL Championship 2000 P3D picture](../n/nhl-championship-2000-p3d.md).

## Technical specification

A scene is a directed graph without loops. Its nodes are called "gobs". A gob can hold other gobs, a 4 × 4 matrix and attributes such as a colour and a material. The same gob may be used in several places.

- Primitives: sphere, cylinder, torus, polygon, polyline, points, list of triangles, mesh, spline surface, text and light
- A point has x, y and z, with 0 as default. A colour has r, g, b (default 0.8) and a (default 1.0). A corner has a position and, if wanted, a colour and a normal.
- A material has the values `:ka`, `:kd`, `:ks`, `:exp`, `:reflect`, `:refract` and `:energy`.
- A camera has a position, the point it looks at, a direction for up, an angle and two depths.
- `snap` draws a gob with given lights and a camera. Everything before it only defines things.

The axes form a right-handed system. A matrix has the shift in its last column.

## Open questions and notes

The description cites the center's own document on the format; that was not found. One search for other readers on GitHub was cut short by the site's limit, so a second reader may exist.

## Sources

- [Description in the Encyclopedia of Graphics File Formats](https://www.fileformat.info/format/p3d/egff.htm)
