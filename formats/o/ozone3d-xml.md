---
id: ozone3d-xml
name: "oZone3D XML model"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["xml"]
mime_types: []
platforms: ["Windows"]
developers: ["oZone3D.Net"]
first_released: "2007"
date_basis: "first version of the exporter Wak"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples"]
---

# oZone3D XML model

3D meshes as XML for Demoniak3D, a program by oZone3D.Net for trying out graphics effects. They come from Wak, an exporter for 3D Studio MAX.

## How to recognise it

An XML file that gives the number of meshes and materials near its start. The names of the elements were not found.

## Versions and variants

Two binary formats of the same makers stand beside it. `.o3mdl` belongs to their engine Hyperion and is made with the LynX viewer. The paid version of Wak wrote a format called O3MF.

## What opens it

| Program | What it does |
|---|---|
| Demoniak3D (Windows, closed) | reads it |
| Wak (plug-in for 3D Studio MAX 7 to 9, closed) | writes it |
| 3D Object Converter (Windows, closed) | reads it, by its list |

## Documentation

- [Wak Exporter](http://www.ozone3d.net/wak/), with its change log
- [Models in Demoniak3D](https://ozone3d.net/demoniak3d/devguide-v1/model.php), the guide for developers
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)

## Samples

The package of [Wak](http://www.ozone3d.net/wak/) holds a sample, `Plane.XML`. It was not opened for this page.

## Original software

- [Demoniak3D 1.23.0](https://ozone3d.net/demoniak3d/download.php), Windows, 28 April 2008. It was not opened for this page.

## Related formats

None known.

## Technical specification

A file holds:

- the materials, with a name, the ambient, diffuse and specular colours and the textures
- the vertices, with a normal and up to 8 pairs of texture coordinates
- the triangles, each with the number of its material

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wak Exporter](http://www.ozone3d.net/wak/), whose first version is of November 7, 2007
- [Models in Demoniak3D](https://ozone3d.net/demoniak3d/devguide-v1/model.php)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)
