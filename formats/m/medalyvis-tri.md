---
id: medalyvis-tri
name: "MedAlyVis mesh"
also_known_as: ["MedAlyVis TRI"]
kinds: ["3D model or scene", "scientific or geospatial"]
extensions: ["tri", "trk"]
mime_types: []
platforms: []
developers: []
first_released: "<=2021"
date_basis: "sourced limit: version 8.0 of 3D Object Converter, April 2021"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "date", "original software", "developer"]
---

# MedAlyVis mesh

Triangle meshes of MedAlyVis, a program that does not seem to be generally available. Its makers worked with those of ImageVis3D.

## How to recognise it

By the ending `.tri`, which many other formats share. There is no signature: the file starts straight with two counts.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| ImageVis3D (open source) | reads and writes it |
| 3D Object Converter (Windows, closed) | reads it, by its history |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ImageVis3D's notes on import](https://github.com/SCIInstitute/ImageVis3D/blob/32a794acf8d1e1785679c3249373e096ecabb99e/doc/import.adoc)
- [History of 3D Object Converter](http://3dconverter.synology.me/3doc/history-h.html)

## Samples

None recorded yet.

## Original software

Not found. archive.org and the web were searched on 28 December 2026 for "MedAlyVis"; only the programs that import the files name it.

## Related formats

- [TRI (Paul Bourke)](../t/tri-paul-bourke.md): another kind of `.tri`

## Technical specification

The file is binary: the number of vertices, the number of triangles, the vertices as floats, and the vertex numbers of the triangles. The byte order is that of the computer that wrote the file, and nothing in the file tells which it was. A second kind of file with lines instead of triangles has the ending `.trk`.

## Open questions and notes

None recorded yet.

## Sources

- [ImageVis3D's notes on import](https://github.com/SCIInstitute/ImageVis3D/blob/32a794acf8d1e1785679c3249373e096ecabb99e/doc/import.adoc)
- [History of 3D Object Converter](http://3dconverter.synology.me/3doc/history-h.html)
